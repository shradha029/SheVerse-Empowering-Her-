import { createFileRoute, Link } from "@tanstack/react-router";

import logo from "@/assets/sheverse-logo.png";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { modules } from "@/lib/modules";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SheVerse — Women's Safety, Live Government Data & Rights" },
      {
        name: "description",
        content:
          "SheVerse unites emergency SOS, live location sharing, anonymous voice and text reporting, and a chatbot that answers from official government sources in real time.",
      },
      { property: "og:title", content: "SheVerse — Empowering Her" },
      {
        property: "og:description",
        content:
          "Emergency SOS, live location, trusted contacts, voice reporting and a government-data assistant — unified in one app.",
      },
    ],
  }),
  component: Home,
});

const differentiators = [
  {
    label: "Prevention, not just reaction",
    body: "Route risk scoring and safe-travel timers warn you before a journey starts — most apps only fire after something has happened.",
  },
  {
    label: "One app, twelve services",
    body: "Safety, live government data, legal rights, reporting and helplines share one identity instead of five disconnected apps.",
  },
  {
    label: "Private on a shared phone",
    body: "Biometric gate, silent notifications and a decoy PIN — because the device is not always yours alone.",
  },
  {
    label: "Works without signal",
    body: "Helplines, nearby help and SMS fallback alerts are cached on the device for the moments data drops.",
  },
];

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="gradient-veil relative overflow-hidden px-6 pb-28 pt-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div className="animate-rise">
            <span className="mb-8 inline-block rounded-full border border-border bg-card px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-primary">
              Safety · Live Data · Rights
            </span>
            <h1 className="mb-8 font-display text-6xl leading-[0.9] tracking-tighter md:text-8xl">
              Your safety is <br />
              <span className="text-iris italic">not a luxury.</span>
            </h1>
            <p className="mb-12 max-w-lg text-xl leading-relaxed text-muted-foreground md:text-2xl">
              A unified support platform for women. Emergency response, official legal data and
              anonymous reporting integrated into a single heartbeat.
            </p>
            <div id="download" className="flex flex-wrap gap-4">
              <div className="flex items-center gap-3 rounded-2xl border border-border bg-card px-6 py-4 shadow-soft">
                <span className="h-8 w-8 rounded-full gradient-iris" />
                <span className="block">
                  <span className="block text-[10px] uppercase tracking-widest text-muted-foreground">
                    Available on
                  </span>
                  <span className="block font-bold">App Store</span>
                </span>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-border bg-card px-6 py-4 shadow-soft">
                <span className="h-8 w-8 rounded-full gradient-iris" />
                <span className="block">
                  <span className="block text-[10px] uppercase tracking-widest text-muted-foreground">
                    Get it on
                  </span>
                  <span className="block font-bold">Google Play</span>
                </span>
              </div>
            </div>
            <div className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-8">
              {[
                { value: "< 5s", label: "SOS dispatch" },
                { value: "12", label: "Modules" },
                { value: "0", label: "Ads or data sales" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl font-bold italic text-primary">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-widest text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative animate-rise [animation-delay:200ms]">
            <div className="mx-auto flex max-w-[440px] flex-col items-center rounded-[2.5rem] border border-border bg-card/70 p-12 text-center shadow-lift backdrop-blur">
              <img
                src={logo}
                alt="SheVerse logo — the letter S drawn as the flowing silhouette of a woman"
                width={1024}
                height={1024}
                loading="eager"
                className="w-52 object-contain md:w-64"
              />
              <p className="mt-8 font-display text-4xl font-bold italic tracking-tight">
                She<span className="text-iris">Verse</span>
              </p>
              <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.35em] text-muted-foreground">
                Empowering Her
              </p>
            </div>
            <div className="absolute -bottom-10 -right-10 -z-10 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute -left-10 -top-10 -z-10 h-56 w-56 rounded-full bg-secondary blur-3xl" />
          </div>
        </div>
      </section>

      <section className="bg-card py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 flex flex-wrap items-end justify-between gap-8">
            <div className="border-l-2 border-primary pl-8">
              <h2 className="mb-4 text-balance font-display text-4xl italic">
                Twelve Pillars of Autonomy
              </h2>
              <p className="max-w-xl text-muted-foreground">
                Every module opens its own page — how it triggers, what it shares, and what it
                deliberately refuses to store.
              </p>
            </div>
            <Link
              to="/modules"
              className="rounded-full border border-border px-6 py-3 text-xs font-bold uppercase tracking-widest transition-colors hover:bg-secondary"
            >
              Browse module library
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {modules.map((module, index) => (
              <Link
                key={module.slug}
                to="/modules/$slug"
                params={{ slug: module.slug }}
                className="group rounded-3xl border border-border bg-background p-8 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
              >
                <p className="mb-4 text-xs font-bold text-primary">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mb-2 text-lg font-semibold">{module.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{module.summary}</p>
                <span className="mt-5 inline-block text-[10px] font-bold uppercase tracking-widest text-primary transition-transform group-hover:translate-x-1">
                  Explore →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-4 font-display text-4xl italic">
            Why SheVerse is <span className="text-iris">different.</span>
          </h2>
          <p className="mb-14 max-w-2xl text-muted-foreground">
            Built against the four failures we found in every other women&apos;s safety platform.
          </p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {differentiators.map((item, index) => (
              <div
                key={item.label}
                className="rounded-3xl gradient-veil border border-border p-8 shadow-soft"
              >
                <p className="mb-5 font-display text-2xl font-bold italic text-primary">
                  0{index + 1}
                </p>
                <h3 className="mb-3 text-lg font-semibold">{item.label}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-emergency px-6 py-20 text-on-emergency shadow-lift md:px-14">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <h2 className="mb-6 font-display text-5xl italic leading-none">
                The Five-Second Response.
              </h2>
              <p className="mb-8 text-xl leading-relaxed opacity-90">
                When seconds matter, SheVerse acts. A dual-trigger SOS sends your location, begins
                ambient audio recording, and alerts every trusted contact and the nearest authority
                simultaneously.
              </p>
              <ul className="mb-10 space-y-4">
                {[
                  "Silent activation via power-button triple-tap",
                  "Automatic local-authority dispatch",
                  "Live audio stream to encrypted cloud backup",
                ].map((item, index) => (
                  <li
                    key={item}
                    className="flex items-center gap-4 border-b border-on-emergency/30 pb-4"
                  >
                    <span className="font-bold">{String(index + 1).padStart(2, "0")}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/modules/$slug"
                params={{ slug: "emergency-sos" }}
                className="inline-block rounded-full bg-on-emergency px-7 py-3 text-xs font-bold uppercase tracking-widest text-emergency transition-transform hover:-translate-y-0.5"
              >
                Open the SOS module
              </Link>
            </div>
            <div className="flex justify-center">
              <Link
                to="/modules/$slug"
                params={{ slug: "emergency-sos" }}
                className="relative block"
              >
                <div className="pulse-emergency absolute inset-0 rounded-full" />
                <div className="relative grid size-48 place-items-center rounded-full bg-on-emergency font-display text-3xl font-bold italic text-emergency shadow-2xl transition-transform hover:scale-105 md:size-64">
                  SOS
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-card py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="mb-12 font-display text-4xl italic">Your Rights, Demystified.</h2>
            <div className="space-y-8">
              <Link
                to="/modules/$slug"
                params={{ slug: "legal-rights" }}
                className="block rounded-3xl border-l-4 border-primary bg-background p-8 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
              >
                <h3 className="mb-4 text-xl font-semibold tracking-tight">
                  Statements &amp; Privacy
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                  A woman&apos;s statement to the police may be recorded by a female officer at her
                  home or another place of her choosing.
                </p>
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  In the Rights module →
                </span>
              </Link>
              <Link
                to="/modules/$slug"
                params={{ slug: "legal-rights" }}
                className="block rounded-3xl border-l-4 border-secondary bg-background p-8 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
              >
                <h3 className="mb-4 text-xl font-semibold tracking-tight">
                  Workplace Protections
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                  The PoSH Act explained: Internal Committee mandates, timelines, and how to file a
                  grievance without retaliation.
                </p>
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  In the Rights module →
                </span>
              </Link>
            </div>
          </div>
          <div className="rounded-3xl bg-background p-8 shadow-soft ring-1 ring-border">
            <h2 className="mb-8 font-display text-2xl italic">Quick Helpline</h2>
            <div className="space-y-6">
              {[
                { label: "Women's Helpline", number: "1091", dial: "1091" },
                { label: "Police Emergency", number: "100 / 112", dial: "112" },
                { label: "Legal Aid Cell", number: "15100", dial: "15100" },
              ].map((line) => (
                <a key={line.dial} href={`tel:${line.dial}`} className="block">
                  <p className="mb-1 text-[10px] uppercase tracking-widest text-muted-foreground">
                    {line.label}
                  </p>
                  <span className="font-sans text-2xl font-bold tracking-tight hover:text-primary">
                    {line.number}
                  </span>
                </a>
              ))}
            </div>
            <Link
              to="/modules/$slug"
              params={{ slug: "helplines" }}
              className="mt-8 inline-block text-xs font-bold uppercase tracking-widest text-primary"
            >
              Full directory →
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
