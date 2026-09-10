import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getModule, modules, type ModuleEntry } from "@/lib/modules";

export const Route = createFileRoute("/_authenticated/modules/$slug")({
  loader: ({ params }) => {
    const module = getModule(params.slug);
    if (!module) throw notFound();
    return { module };
  },
  head: ({ loaderData }) => {
    const module = loaderData?.module;
    const title = module ? `${module.title} — SheVerse` : "Module — SheVerse";
    const description = module?.summary ?? "A SheVerse module.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: ModulePage,
});

function ModulePage() {
  const { module } = Route.useLoaderData() as { module: ModuleEntry };
  const index = modules.findIndex((m) => m.slug === module.slug);
  const next = modules[(index + 1) % modules.length]!;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="gradient-veil px-6 pb-20 pt-20">
        <div className="mx-auto max-w-5xl">
          <Link
            to="/modules"
            className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary hover:opacity-70"
          >
            ← All modules
          </Link>
          <div className="mt-8 flex items-center gap-4">
            <span className="grid size-12 place-items-center rounded-2xl gradient-iris font-display text-lg font-bold italic text-primary-foreground shadow-soft">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="rounded-full border border-border bg-card px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              {module.category}
            </span>
          </div>
          <h1 className="mt-8 font-display text-5xl leading-[0.95] tracking-tighter md:text-6xl">
            {module.title}
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-muted-foreground">
            {module.intro}
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {module.points.map((point) => (
            <div
              key={point.title}
              className="rounded-3xl border border-border bg-card p-8 shadow-soft"
            >
              <h2 className="mb-3 font-display text-xl italic">{point.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{point.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-border bg-card p-10 shadow-soft md:p-14">
          <h2 className="mb-10 font-display text-3xl italic">How it works</h2>
          <ol className="space-y-6">
            {module.steps.map((step, stepIndex) => (
              <li key={step} className="flex gap-5 border-b border-border pb-6 last:border-0">
                <span className="font-display text-2xl font-bold italic text-primary">
                  {String(stepIndex + 1).padStart(2, "0")}
                </span>
                <span className="pt-1 leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to={module.related}
              className="rounded-full gradient-iris px-7 py-3 text-xs font-bold uppercase tracking-widest text-primary-foreground shadow-soft transition-all hover:shadow-lift"
            >
              See it in context
            </Link>
            <Link
              to="/modules/$slug"
              params={{ slug: next.slug }}
              className="rounded-full border border-border px-7 py-3 text-xs font-bold uppercase tracking-widest transition-colors hover:bg-secondary"
            >
              Next: {next.title}
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
