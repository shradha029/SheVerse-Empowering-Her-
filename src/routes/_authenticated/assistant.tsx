import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ReactMarkdown from "react-markdown";

import { LanguageSelect } from "@/components/LanguageSelect";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { VoiceInput } from "@/components/VoiceInput";
import { govSources } from "@/lib/gov-sources";
import { languageName } from "@/lib/languages";
import { askOfficialAssistant, type AssistantSource } from "@/lib/live-data.functions";
import { useLanguage } from "@/lib/use-language";

export const Route = createFileRoute("/_authenticated/assistant")({
  head: () => ({
    meta: [
      { title: "Ask SheVerse — Live Government Data Assistant" },
      {
        name: "description",
        content:
          "Ask about your legal rights, complaint procedure or helplines. SheVerse retrieves answers live from official Indian government portals and cites every source.",
      },
      { property: "og:title", content: "Ask SheVerse — Live Government Data Assistant" },
      {
        property: "og:description",
        content:
          "A retrieval-grounded chatbot that answers from NCW, WCD, NALSA, India Code and MHA sources in real time — by voice or text.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AssistantPage,
});

type Turn = { role: "user" | "assistant"; content: string; sources?: AssistantSource[] };

const examples = [
  "What can I do if a police station refuses to file my FIR?",
  "How does the Internal Committee work under the PoSH Act?",
  "Which helpline should I call for domestic violence at night?",
  "Am I eligible for free legal aid, and how do I apply?",
];

function AssistantPage() {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useLanguage();

  async function send(question: string) {
    const trimmed = question.trim();
    if (!trimmed || busy) return;
    setError(null);
    setInput("");
    const history: Turn[] = [...turns, { role: "user", content: trimmed }];
    setTurns(history);
    setBusy(true);
    try {
      const reply = await askOfficialAssistant({
        data: {
          messages: history.map((turn) => ({ role: turn.role, content: turn.content })),
          language,
        },
      });
      setTurns([
        ...history,
        { role: "assistant", content: reply.answer, sources: reply.sources },
      ]);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The assistant could not answer.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="px-6 pb-14 pt-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
            Live Government Data · RAG
          </p>
          <h1 className="max-w-3xl font-display text-5xl leading-[0.95] tracking-tighter md:text-7xl">
            Ask once. <span className="italic text-primary">Answered from the source.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-muted-foreground">
            Every answer is retrieved in real time from official government portals, then written in
            plain language with the source links attached. Type it, or speak it.
          </p>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-soft md:p-10">
            <div className="space-y-6">
              {turns.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border p-6">
                  <p className="mb-4 text-sm font-semibold">Try one of these</p>
                  <div className="flex flex-wrap gap-2">
                    {examples.map((example) => (
                      <button
                        key={example}
                        type="button"
                        onClick={() => void send(example)}
                        className="rounded-full border border-border px-4 py-2 text-left text-xs text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                      >
                        {example}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              {turns.map((turn, index) => (
                <div key={index} className={turn.role === "user" ? "text-right" : ""}>
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
                    {turn.role === "user" ? "You" : "SheVerse Assistant"}
                  </p>
                  <div
                    className={`inline-block max-w-full rounded-2xl px-5 py-4 text-left text-sm leading-relaxed ${
                      turn.role === "user"
                        ? "gradient-iris text-primary-foreground"
                        : "border border-border bg-background"
                    }`}
                  >
                    {turn.role === "assistant" ? (
                      <div className="prose prose-sm max-w-none prose-headings:font-display prose-a:text-primary">
                        <ReactMarkdown>{turn.content}</ReactMarkdown>
                      </div>
                    ) : (
                      turn.content
                    )}
                  </div>
                  {turn.sources?.length ? (
                    <div className="mt-3 space-y-1">
                      <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">
                        Sources retrieved live
                      </p>
                      {turn.sources.map((source, sourceIndex) => (
                        <a
                          key={source.url}
                          href={source.url}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="block text-xs text-muted-foreground underline decoration-dotted hover:text-primary"
                        >
                          [{sourceIndex + 1}] {source.authority} — {source.label}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}

              {busy ? (
                <p className="text-sm text-muted-foreground">
                  Fetching official pages and composing a grounded answer…
                </p>
              ) : null}
              {error ? <p className="text-sm text-emergency">{error}</p> : null}
            </div>

            <form
              className="mt-8 space-y-4"
              onSubmit={(event) => {
                event.preventDefault();
                void send(input);
              }}
            >
              <textarea
                value={input}
                onChange={(event) => setInput(event.target.value)}
                rows={3}
                placeholder="Ask about a law, a procedure, a helpline or a scheme…"
                className="w-full resize-none rounded-2xl border border-border bg-background px-5 py-4 text-sm outline-none focus:border-primary"
              />
              <LanguageSelect
                value={language}
                onChange={setLanguage}
                className="max-w-xs"
                label={`Answer in ${languageName(language)}`}
              />
              <div className="grid gap-3 md:grid-cols-2">
                <VoiceInput onTranscript={(text) => setInput(text)} label="Ask by voice" />
                <button
                  type="submit"
                  disabled={busy || !input.trim()}
                  className="rounded-2xl gradient-iris px-6 py-4 text-sm font-bold uppercase tracking-widest text-primary-foreground shadow-soft transition-all hover:shadow-lift disabled:opacity-50"
                >
                  {busy ? "Retrieving…" : "Ask the assistant"}
                </button>
              </div>
            </form>
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
              <h2 className="mb-4 font-display text-2xl italic">How the retrieval works</h2>
              <ol className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                <li>1. Your question selects the relevant official portals.</li>
                <li>2. Those pages are fetched live and split into passages.</li>
                <li>3. The closest passages become the only context the model may use.</li>
                <li>4. The answer ships with the exact source links.</li>
              </ol>
            </div>
            <div className="rounded-3xl border border-border p-8">
              <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-primary">
                Source whitelist
              </h2>
              <ul className="space-y-2 text-xs text-muted-foreground">
                {Array.from(new Set(govSources.map((source) => source.authority))).map(
                  (authority) => (
                    <li key={authority}>{authority}</li>
                  ),
                )}
              </ul>
            </div>
            <div className="rounded-3xl bg-emergency p-8 text-on-emergency">
              <p className="text-xs font-bold uppercase tracking-widest">If you are in danger now</p>
              <a href="tel:112" className="mt-2 block font-display text-5xl font-bold italic">
                112
              </a>
              <p className="mt-3 text-sm opacity-90">
                Call first, ask later. Women&apos;s helpline: 1091.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
