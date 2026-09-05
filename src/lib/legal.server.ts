import { chatComplete } from "./gemini.server";
import { legalTopics } from "./legal-library";
import { languageName } from "./languages";
import { retrieveOfficialPassages } from "./rag.server";

export type LegalBriefSource = { label: string; authority: string; url: string };
export type LegalBrief = {
  topicId: string;
  language: string;
  brief: string;
  sources: LegalBriefSource[];
  grounded: boolean;
  retrievedAt: string;
};

/** Fetches the current official wording for a legal topic and rewrites it in the chosen language. */
export async function buildLegalBrief(topicId: string, language: string): Promise<LegalBrief> {
  const topic = legalTopics.find((entry) => entry.id === topicId);
  if (!topic) throw new Error("Unknown legal topic.");

  const { passages, reached } = await retrieveOfficialPassages(
    `${topic.title} ${topic.law} ${topic.query}`,
    8,
  );

  const context = passages
    .map(
      (passage, index) =>
        `[${index + 1}] ${passage.authority} — ${passage.sourceLabel}\nURL: ${passage.url}\n${passage.text}`,
    )
    .join("\n\n---\n\n");

  // Fallback: if the live government pages could not be reached this time,
  // fall back to this exact topic's own curated summary/entitlements/first
  // steps from legal-library.ts, instead of leaving Gemini with no grounding
  // at all. This reuses your group's existing library content as-is — it
  // does not add or change any of that data.
  const fallbackContext = [
    `${topic.authority} — ${topic.title} (${topic.law})`,
    `Summary: ${topic.summary}`,
    `Entitlements: ${topic.entitlements.join("; ")}`,
    `First steps: ${topic.firstSteps.join("; ")}`,
  ].join("\n");

  const target = languageName(language);

  const prompt = [
    `Write a practical legal brief for a woman in India about: ${topic.title} (${topic.law}).`,
    `Write the entire answer in ${target}. Keep law names, Act titles, section numbers and helpline numbers in their official form.`,
    "Structure it with these markdown headings, in this order:",
    "### What the law covers",
    "### What you are entitled to",
    "### How to act, step by step",
    "### Deadlines and cautions",
    "Rules: use only the retrieved official context for anything specific; cite it inline as [1], [2]. If the context does not confirm a detail, say it is not confirmed by the sources retrieved just now. Be calm, concrete and brief — no more than 350 words. For immediate danger, tell her to call 112 or 1091 first.",
    context
      ? `RETRIEVED OFFICIAL CONTEXT (live):\n\n${context}`
      : `RETRIEVED OFFICIAL CONTEXT: the live government pages could not be reached just now. Use SheVerse's own curated legal library below instead, and say plainly in the brief that this is from the app's curated library rather than freshly retrieved, so the reader knows to double-check anything time-sensitive.\n\nCURATED LIBRARY CONTEXT:\n${fallbackContext}`,
  ].join("\n");

  const brief = await chatComplete(
    "You are the SheVerse legal desk. You explain Indian law for women using only officially retrieved government text, in the reader's own language.",
    [{ role: "user", content: prompt }],
    { temperature: 0.2 },
  );

  const seen = new Set<string>();
  const sources: LegalBriefSource[] = [];
  for (const passage of passages) {
    if (seen.has(passage.url)) continue;
    seen.add(passage.url);
    sources.push({ label: passage.sourceLabel, authority: passage.authority, url: passage.url });
  }
  if (sources.length === 0) {
    for (const source of reached) {
      sources.push({ label: source.label, authority: source.authority, url: source.url });
    }
  }

  return {
    topicId,
    language,
    brief,
    sources,
    grounded: passages.length > 0,
    retrievedAt: new Date().toISOString(),
  };
}
