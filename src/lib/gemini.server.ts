/**
 * gemini.server.ts
 *
 * Replaces the Lovable AI Gateway (ai.gateway.lovable.dev) with a direct call
 * to Google's Gemini API, so this project runs on a free GEMINI_API_KEY and
 * has no dependency on a Lovable account or Lovable credits.
 *
 * Both call sites that used to hit the gateway (live-data.functions.ts and
 * legal.server.ts) now import from here instead. Nothing else changes —
 * they still pass a system prompt + a message history and get text back.
 */

const GEMINI_MODEL = process.env["GEMINI_MODEL"] || "gemini-3.6-flash";
const GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta/models";

export type ChatMessage = { role: "user" | "assistant"; content: string };

function requireKey(): string {
  const key = process.env["GEMINI_API_KEY"];
  if (!key) {
    throw new Error(
      "AI is not configured for this project yet — add GEMINI_API_KEY to your .env (get a free one at https://aistudio.google.com/app/apikey).",
    );
  }
  return key;
}

function toGeminiContents(messages: ChatMessage[]) {
  // Gemini uses "model" instead of "assistant" for its own turns.
  return messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));
}

async function readGeminiError(response: Response): Promise<never> {
  const detail = await response.text().catch(() => "");
  if (response.status === 429) {
    throw new Error("The assistant is handling too many requests right now — try again in a minute.");
  }
  if (response.status === 404) {
    throw new Error(
      `Gemini model "${GEMINI_MODEL}" was not found — it may have been renamed/retired. Check https://ai.google.dev/gemini-api/docs/models for the current model id and set GEMINI_MODEL in .env.`,
    );
  }
  throw new Error(`Assistant unavailable (${response.status}). ${detail.slice(0, 300)}`);
}

/**
 * chatComplete(systemPrompt, messages)
 * Drop-in replacement for the old "/chat/completions" gateway call.
 * `messages` is the conversation so far (user/assistant turns only — the
 * system prompt is passed separately and sent as Gemini's systemInstruction).
 */
export async function chatComplete(
  systemPrompt: string,
  messages: ChatMessage[],
  { temperature = 0.2, thinkingLevel = "low" }: { temperature?: number; thinkingLevel?: string } = {},
): Promise<string> {
  const key = requireKey();

  const response = await fetch(`${GEMINI_BASE}/${GEMINI_MODEL}:generateContent?key=${key}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: toGeminiContents(messages),
      generationConfig: {
        temperature,
        thinkingConfig: { thinkingLevel },
      },
    }),
  });

  if (!response.ok) await readGeminiError(response);

  const payload = (await response.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  const text = payload.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("The assistant returned no text — check safety filters or quota.");
  return text.trim();
}

/**
 * transcribeAudio(base64Audio, mimeType)
 * Gemini accepts audio natively as an inline_data part — no separate
 * transcription model needed like the old OpenAI-Whisper-via-gateway call.
 */
export async function transcribeAudio(base64Audio: string, mimeType: string): Promise<string> {
  const key = requireKey();

  const response = await fetch(`${GEMINI_BASE}/${GEMINI_MODEL}:generateContent?key=${key}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [
            {
              text:
                "Transcribe this audio exactly as spoken, in its original language (English or Hindi). Output ONLY the transcription, no preamble, no translation.",
            },
            { inlineData: { mimeType, data: base64Audio } },
          ],
        },
      ],
      generationConfig: {
        temperature: 0,
        thinkingConfig: { thinkingLevel: "minimal" },
      },
    }),
  });

  if (!response.ok) await readGeminiError(response);

  const payload = (await response.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  const text = payload.candidates?.[0]?.content?.parts?.[0]?.text;
  return (text ?? "").trim();
}
