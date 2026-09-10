import { createFileRoute } from "@tanstack/react-router";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const Route = createFileRoute("/_authenticated/safety")({
  head: () => ({
    meta: [
      { title: "Safety & Emergency SOS — SheVerse" },
      {
        name: "description",
        content:
          "How SheVerse protects you: emergency SOS, live location sharing, trusted contacts, community incident reporting and nearby police stations and hospitals.",
      },
      { property: "og:title", content: "Safety & Emergency SOS — SheVerse" },
      {
        property: "og:description",
        content:
          "SOS triggers, live location sharing, trusted contacts and a community safety map inside one app.",
      },
    ],
  }),
  component: SafetyPage,
});

const features = [
  {
    title: "Emergency SOS",
    body: "Trigger by triple-tapping the power button, holding the in-app dial, or speaking a private phrase. The alert leaves your device in under five seconds.",
  },
  {
    title: "Live Location Sharing",
    body: "Share a moving journey rather than a single pin. Contacts see your route, battery level and ETA, and sharing ends itself on arrival.",
  },
  {
    title: "Trusted Contacts",
    body: "Choose up to five people who receive every alert. Each one is verified once, then reachable instantly without a search.",
  },
  {
    title: "Community Incident Reporting",
    body: "Report harassment, stalking or unlit streets anonymously. Reports aggregate into a neighbourhood safety layer other users can read before travelling.",
  },
  {
    title: "Nearby Police & Hospitals",
    body: "An offline-cached directory of the closest stations, casualty wards and 24-hour pharmacies, sorted by real travel distance.",
  },
];

function SafetyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="px-6 pb-20 pt-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
            Safety Module
          </p>
          <h1 className="max-w-3xl font-display text-5xl leading-[0.95] tracking-tighter md:text-7xl">
            Help that arrives <span className="italic text-primary">before you explain.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-muted-foreground">
            Every safety feature in SheVerse assumes you may have one hand, three seconds and no
            signal to spare. Nothing requires typing.
          </p>
        </div>
      </section>

      <section className="bg-card py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-px border border-border bg-border md:grid-cols-2">
            {features.map((feature, index) => (
              <div key={feature.title} className="bg-background p-10">
                <p className="mb-4 text-xs font-bold text-primary">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mb-3 font-display text-2xl italic">{feature.title}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.body}</p>
              </div>
            ))}
            <div className="bg-emergency p-10">
              <p className="mb-4 text-xs font-bold uppercase tracking-widest">In an emergency</p>
              <a href="tel:112" className="font-display text-5xl font-bold italic">
                112
              </a>
              <p className="mt-3 text-sm leading-relaxed opacity-90">
                Call the national emergency response line directly. SheVerse never replaces it — it
                reaches it faster.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
