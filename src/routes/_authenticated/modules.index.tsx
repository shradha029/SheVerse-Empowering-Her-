import { createFileRoute, Link } from "@tanstack/react-router";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { modules } from "@/lib/modules";

export const Route = createFileRoute("/_authenticated/modules/")({
  head: () => ({
    meta: [
      { title: "All Twelve Modules — SheVerse" },
      {
        name: "description",
        content:
          "Explore every SheVerse module: emergency SOS, live location, trusted contacts, the government-data assistant, voice reporting, legal rights, helplines and nearby help.",
      },
      { property: "og:title", content: "All Twelve Modules — SheVerse" },
      {
        property: "og:description",
        content:
          "Twelve connected modules covering safety, live official data, rights and emergency response for women.",
      },
    ],
  }),
  component: ModulesIndex,
});

function ModulesIndex() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="gradient-veil px-6 pb-20 pt-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
            Module Library
          </p>
          <h1 className="max-w-3xl font-display text-5xl leading-[0.95] tracking-tighter md:text-7xl">
            Twelve modules. <span className="text-iris italic">One tap apart.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-muted-foreground">
            Every module is documented in full — how it triggers, what it shares, and what it
            deliberately refuses to store.
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((module, index) => (
            <Link
              key={module.slug}
              to="/modules/$slug"
              params={{ slug: module.slug }}
              className="group rounded-3xl border border-border bg-card p-8 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="text-xs font-bold text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="rounded-full bg-secondary px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-secondary-foreground">
                  {module.category}
                </span>
              </div>
              <h2 className="mb-3 font-display text-2xl italic">{module.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{module.summary}</p>
              <span className="mt-6 inline-block text-xs font-bold uppercase tracking-widest text-primary transition-transform group-hover:translate-x-1">
                Open module →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
