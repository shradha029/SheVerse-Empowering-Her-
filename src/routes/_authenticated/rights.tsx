import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import ReactMarkdown from "react-markdown";

import { LanguageSelect } from "@/components/LanguageSelect";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { govSources } from "@/lib/gov-sources";
import { languageName } from "@/lib/languages";
import { legalAreas, legalTopics, type LegalTopic } from "@/lib/legal-library";
import { fetchLegalBrief } from "@/lib/live-data.functions";
import { useLanguage } from "@/lib/use-language";

export const Route = createFileRoute("/_authenticated/rights")({
  head: () => ({
    meta: [
      { title: "Women's Legal Rights in India — Live Official Briefs | SheVerse" },
      {
        name: "description",
        content:
          "Fifteen legal areas for women in India — domestic violence, PoSH, dowry, maintenance, property, cyber abuse and free legal aid — with briefs built live from NALSA, NCW, WCD and India Code in 20+ languages.",
      },
      { property: "og:title", content: "Women's Legal Rights — Live Official Briefs" },
      {
        property: "og:description",
        content:
          "Entitlements, first steps and deadlines for every major women's law in India, retrieved live from government portals in your language.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RightsPage,
});

const helplines = [
  { number: "1091", label: "Women's Helpline (24x7)" },
  { number: "112", label: "National Emergency Response" },
  { number: "181", label: "Women in Distress / One Stop Centre" },
  { number: "15100", label: "Free Legal Aid — NALSA" },
  { number: "1930", label: "Cyber Financial Fraud" },
  { number: "1098", label: "Childline" },
  { number: "14416", label: "Tele-MANAS Mental Health" },
  { number: "7827170170", label: "NCW WhatsApp Complaint Line" },
];

const procedure = [
  {
    step: "Record it",
    body: "Dates, places, witnesses, screenshots and medical papers. Evidence collected early decides the case later.",
  },
  {
    step: "Choose the door",
    body: "Police station, Protection Officer, Internal Committee, One Stop Centre or an online portal — each has a different speed.",
  },
  {
    step: "Get a receipt",
    body: "An FIR copy, an acknowledgement number or a Domestic Incident Report — always leave with proof you complained.",
  },
  {
    step: "Ask for interim relief",
    body: "Protection, residence, maintenance or compensation can be ordered while the case is still running.",
  },
  {
    step: "Take the free lawyer",
    body: "Call 15100. A panel lawyer, drafting and court fees cost nothing, at every level of court.",
  },
];

function RightsPage() {
  const [language, setLanguage] = useLanguage();
  const [area, setArea] = useState<string>("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const [briefs, setBriefs] = useState<
    Record<
      string,
      { status: "loading" | "ready" | "error"; text?: string; error?: string; sources?: { label: string; authority: string; url: string }[] }
    >
  >({});

  const visible =
    area === "All" ? legalTopics : legalTopics.filter((topic) => topic.area === area);

  async function loadBrief(topic: LegalTopic) {
    setBriefs((current) => ({ ...current, [topic.id]: { status: "loading" } }));
    try {
      const result = await fetchLegalBrief({ data: { topicId: topic.id, language } });
      setBriefs((current) => ({
        ...current,
        [topic.id]: { status: "ready", text: result.brief, sources: result.sources },
      }));
    } catch (caught) {
      setBriefs((current) => ({
        ...current,
        [topic.id]: {
          status: "error",
          error: caught instanceof Error ? caught.message : "Could not build that brief.",
        },
      }));
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="gradient-veil px-6 pb-20 pt-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
            Legal Rights Framework · Live official data
          </p>
          <h1 className="max-w-4xl font-display text-5xl leading-[0.95] tracking-tighter md:text-7xl">
            The law is on your side.{" "}
            <span className="italic text-primary">Read it in your language.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-muted-foreground">
            Fifteen legal areas, every entitlement spelled out, and a brief that is rebuilt from the
            official portals the moment you ask for it — NALSA, NCW, WCD, India Code, MHA and eCourts.
          </p>
          <div className="mt-10 flex flex-wrap items-end gap-4">
            <LanguageSelect
              value={language}
              onChange={setLanguage}
              className="w-64"
              label="Brief language"
            />
            <Link
              to="/assistant"
              className="rounded-full border border-border bg-card px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors hover:border-primary hover:text-primary"
            >
              Ask a specific question →
            </Link>
          </div>
          <div className="mt-12 grid max-w-3xl grid-cols-3 gap-6 border-t border-border pt-8">
            {[
              { value: `${legalTopics.length}`, label: "Legal areas" },
              { value: `${govSources.length}`, label: "Official sources" },
              { value: "23", label: "Languages" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl font-bold italic text-primary">{stat.value}</p>
                <p className="mt-1 text-[10px] uppercase tracking-widest text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-8 border-l-2 border-primary pl-8 font-display text-4xl italic">
            The Legal Library
          </h2>
          <div className="mb-10 flex flex-wrap gap-2 pl-8">
            {["All", ...legalAreas].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setArea(option)}
                className={`rounded-full border px-5 py-2 text-xs font-bold uppercase tracking-widest transition-colors ${
                  area === option
                    ? "border-transparent gradient-iris text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="space-y-5">
            {visible.map((topic) => {
              const brief = briefs[topic.id];
              const open = openId === topic.id;
              return (
                <article
                  key={topic.id}
                  id={topic.id}
                  className="scroll-mt-28 rounded-3xl border border-border bg-background p-8 shadow-soft md:p-10"
                >
                  <div className="flex flex-wrap items-start justify-between gap-6">
                    <div className="max-w-2xl">
                      <p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-primary">
                        {topic.area}
                      </p>
                      <h3 className="mb-2 font-display text-3xl italic">{topic.title}</h3>
                      <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                        {topic.law}
                      </p>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {topic.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpenId(open ? null : topic.id)}
                      className="rounded-full border border-border px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors hover:border-primary hover:text-primary"
                    >
                      {open ? "Close" : "Open"}
                    </button>
                  </div>

                  {open ? (
                    <div className="mt-8 grid gap-8 border-t border-border pt-8 lg:grid-cols-2">
                      <div>
                        <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-primary">
                          What you are entitled to
                        </h4>
                        <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                          {topic.entitlements.map((item) => (
                            <li key={item} className="flex gap-3">
                              <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-primary">
                          First steps
                        </h4>
                        <ol className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                          {topic.firstSteps.map((item, index) => (
                            <li key={item} className="flex gap-3">
                              <span className="font-bold text-primary">
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              {item}
                            </li>
                          ))}
                        </ol>
                      </div>

                      <div className="lg:col-span-2">
                        <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-card p-5">
                          <button
                            type="button"
                            onClick={() => void loadBrief(topic)}
                            disabled={brief?.status === "loading"}
                            className="rounded-full gradient-iris px-6 py-3 text-xs font-bold uppercase tracking-widest text-primary-foreground shadow-soft transition-all hover:shadow-lift disabled:opacity-50"
                          >
                            {brief?.status === "loading"
                              ? "Fetching official pages…"
                              : `Build live brief in ${languageName(language)}`}
                          </button>
                          <p className="text-xs text-muted-foreground">
                            Retrieved now from {topic.authority} and related official portals.
                          </p>
                        </div>

                        {brief?.status === "error" ? (
                          <p className="mt-4 text-sm text-emergency">{brief.error}</p>
                        ) : null}

                        {brief?.status === "ready" ? (
                          <div className="mt-6 rounded-2xl border border-border bg-card p-6 md:p-8">
                            <div className="prose prose-sm max-w-none prose-headings:font-display prose-a:text-primary">
                              <ReactMarkdown>{brief.text ?? ""}</ReactMarkdown>
                            </div>
                            {brief.sources?.length ? (
                              <div className="mt-6 space-y-1 border-t border-border pt-4">
                                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">
                                  Sources retrieved live
                                </p>
                                {brief.sources.map((source, index) => (
                                  <a
                                    key={source.url}
                                    href={source.url}
                                    target="_blank"
                                    rel="noreferrer noopener"
                                    className="block text-xs text-muted-foreground underline decoration-dotted hover:text-primary"
                                  >
                                    [{index + 1}] {source.authority} — {source.label}
                                  </a>
                                ))}
                              </div>
                            ) : null}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-12 border-l-2 border-primary pl-8 font-display text-4xl italic">
            How a complaint actually moves
          </h2>
          <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-5">
            {procedure.map((item, index) => (
              <div
                key={item.step}
                className="rounded-3xl gradient-veil border border-border p-7 shadow-soft"
              >
                <p className="mb-4 font-display text-2xl font-bold italic text-primary">
                  0{index + 1}
                </p>
                <h3 className="mb-3 font-semibold">{item.step}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-12 border-l-2 border-primary pl-8 font-display text-4xl italic">
            Emergency &amp; Legal Helpline Directory
          </h2>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {helplines.map((line) => (
              <a
                key={line.number}
                href={`tel:${line.number}`}
                className="bg-background p-8 transition-colors hover:bg-secondary"
              >
                <p className="font-display text-3xl font-bold italic">{line.number}</p>
                <p className="mt-2 text-[10px] uppercase tracking-widest text-muted-foreground">
                  {line.label}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-4 font-display text-4xl italic">Where every brief comes from</h2>
          <p className="mb-12 max-w-2xl text-muted-foreground">
            SheVerse never quotes a blog. These are the only pages it is allowed to read, fetched at
            the moment you ask.
          </p>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2">
            {govSources.map((source) => (
              <a
                key={source.id}
                href={source.url}
                target="_blank"
                rel="noreferrer noopener"
                className="bg-card p-7 transition-colors hover:bg-secondary"
              >
                <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-primary">
                  {source.authority}
                </p>
                <p className="text-sm text-muted-foreground">{source.label}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
