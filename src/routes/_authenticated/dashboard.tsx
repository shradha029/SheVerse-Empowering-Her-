import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";

import { LanguageSelect } from "@/components/LanguageSelect";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { supabase } from "@/integrations/supabase/client";
import { languageName } from "@/lib/languages";
import { legalTopics } from "@/lib/legal-library";
import { useLanguage } from "@/lib/use-language";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "Your SheVerse Dashboard — safety at a glance" },
      {
        name: "description",
        content:
          "One screen with your emergency numbers, trusted contacts, latest community reports and live legal briefs in your language.",
      },
      { property: "og:title", content: "Your SheVerse Dashboard" },
      {
        property: "og:description",
        content: "Emergency numbers, trusted contacts, community alerts and legal briefs together.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DashboardPage,
});

const helplines = [
  { number: "112", label: "Emergency response" },
  { number: "1091", label: "Women's helpline" },
  { number: "181", label: "Women in distress" },
  { number: "15100", label: "Free legal aid" },
  { number: "1930", label: "Cyber financial fraud" },
  { number: "1098", label: "Childline" },
];

function DashboardPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [language, setLanguage] = useLanguage();
  const [userId, setUserId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactRelation, setContactRelation] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUserId(data.user?.id ?? null));
  }, []);

  const profile = useQuery({
    queryKey: ["profile", userId],
    enabled: Boolean(userId),
    queryFn: async () => {
      const { data, error: queryError } = await supabase
        .from("profiles")
        .select("id, display_name, city, state, preferred_language")
        .eq("id", userId!)
        .maybeSingle();
      if (queryError) throw queryError;
      return data;
    },
  });

  const contacts = useQuery({
    queryKey: ["trusted_contacts", userId],
    enabled: Boolean(userId),
    queryFn: async () => {
      const { data, error: queryError } = await supabase
        .from("trusted_contacts")
        .select("id, name, relationship, phone, priority")
        .order("priority", { ascending: true });
      if (queryError) throw queryError;
      return data ?? [];
    },
  });

  const reports = useQuery({
    queryKey: ["recent_reports"],
    queryFn: async () => {
      const { data, error: queryError } = await supabase
        .from("incident_reports")
        .select("id, category, description, city, state, location_text, created_at")
        .order("created_at", { ascending: false })
        .limit(5);
      if (queryError) throw queryError;
      return data ?? [];
    },
  });

  useEffect(() => {
    const stored = profile.data?.preferred_language;
    if (stored) setLanguage(stored);
  }, [profile.data?.preferred_language, setLanguage]);

  async function saveLanguage(code: string) {
    setLanguage(code);
    if (!userId) return;
    await supabase
      .from("profiles")
      .upsert({ id: userId, preferred_language: code })
      .select()
      .maybeSingle();
    void queryClient.invalidateQueries({ queryKey: ["profile", userId] });
  }

  async function addContact(event: React.FormEvent) {
    event.preventDefault();
    if (!userId || saving) return;
    setSaving(true);
    setError(null);
    const { error: insertError } = await supabase.from("trusted_contacts").insert({
      user_id: userId,
      name: contactName.trim(),
      phone: contactPhone.trim(),
      relationship: contactRelation.trim() || null,
      priority: (contacts.data?.length ?? 0) + 1,
    });
    setSaving(false);
    if (insertError) {
      setError(insertError.message);
      return;
    }
    setContactName("");
    setContactPhone("");
    setContactRelation("");
    void queryClient.invalidateQueries({ queryKey: ["trusted_contacts", userId] });
  }

  async function removeContact(id: string) {
    await supabase.from("trusted_contacts").delete().eq("id", id);
    void queryClient.invalidateQueries({ queryKey: ["trusted_contacts", userId] });
  }

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    void navigate({ to: "/auth", replace: true });
  }

  const greeting = profile.data?.display_name?.trim() || "there";
  const briefTopics = legalTopics.slice(0, 4);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="gradient-veil px-6 pb-12 pt-16">
        <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
              Your dashboard
            </p>
            <h1 className="font-display text-5xl leading-[0.95] tracking-tighter md:text-6xl">
              Hello, <span className="italic text-primary">{greeting}.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Everything that matters in an emergency, on one screen. Answers arrive in{" "}
              {languageName(language)}.
            </p>
          </div>
          <div className="flex items-end gap-4">
            <LanguageSelect value={language} onChange={saveLanguage} label="Language" />
            <button
              type="button"
              onClick={signOut}
              className="rounded-full border border-border px-5 py-2 text-xs font-bold uppercase tracking-widest transition-colors hover:bg-secondary"
            >
              Sign out
            </button>
          </div>
        </div>
      </section>

      <section className="px-6 pb-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_1.4fr]">
          <div className="rounded-3xl bg-emergency p-8 text-on-emergency shadow-lift">
            <p className="text-xs font-bold uppercase tracking-widest">If you are in danger now</p>
            <a href="tel:112" className="mt-3 block font-display text-6xl font-bold italic">
              112
            </a>
            <p className="mt-4 text-sm opacity-90">
              One tap dials the national emergency response. Women&apos;s helpline: 1091.
            </p>
            <Link
              to="/modules/$slug"
              params={{ slug: "emergency-sos" }}
              className="mt-6 inline-block rounded-full bg-on-emergency px-6 py-3 text-xs font-bold uppercase tracking-widest text-emergency"
            >
              How the SOS works
            </Link>
          </div>

          <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
            <h2 className="mb-6 font-display text-2xl italic">Helplines, one tap away</h2>
            <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {helplines.map((line) => (
                <a
                  key={line.number}
                  href={`tel:${line.number}`}
                  className="bg-background p-5 transition-colors hover:bg-secondary"
                >
                  <p className="font-display text-2xl font-bold italic">{line.number}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-widest text-muted-foreground">
                    {line.label}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          {[
            {
              to: "/assistant" as const,
              title: "Ask the assistant",
              body: "A grounded answer from official portals, in your language, with sources.",
            },
            {
              to: "/report" as const,
              title: "Report by voice or text",
              body: "Speak your concern — it is transcribed and filed anonymously.",
            },
            {
              to: "/nearby" as const,
              title: "Nearby police & hospitals",
              body: "Live results around you with call and direction links.",
            },
          ].map((card) => (
            <Link
              key={card.to}
              to={card.to}
              className="group rounded-3xl border border-border bg-card p-8 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
            >
              <h3 className="mb-3 text-lg font-semibold">{card.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{card.body}</p>
              <span className="mt-5 inline-block text-[10px] font-bold uppercase tracking-widest text-primary transition-transform group-hover:translate-x-1">
                Open →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="px-6 pb-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
            <h2 className="mb-2 font-display text-2xl italic">Trusted contacts</h2>
            <p className="mb-6 text-sm text-muted-foreground">
              The people alerted first. Only you can see this list.
            </p>

            <div className="mb-6 space-y-3">
              {contacts.isLoading ? (
                <p className="text-sm text-muted-foreground">Loading…</p>
              ) : contacts.data?.length ? (
                contacts.data.map((contact) => (
                  <div
                    key={contact.id}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-background p-4"
                  >
                    <div>
                      <p className="font-semibold">{contact.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {contact.relationship ? `${contact.relationship} · ` : ""}
                        {contact.phone}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <a
                        href={`tel:${contact.phone}`}
                        className="rounded-full gradient-iris px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-primary-foreground"
                      >
                        Call
                      </a>
                      <button
                        type="button"
                        onClick={() => void removeContact(contact.id)}
                        className="rounded-full border border-border px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-emergency"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="rounded-2xl border border-dashed border-border p-5 text-sm text-muted-foreground">
                  No contacts yet. Add at least two people who would answer at 2am.
                </p>
              )}
            </div>

            <form className="grid gap-3 sm:grid-cols-3" onSubmit={addContact}>
              <input
                required
                value={contactName}
                onChange={(event) => setContactName(event.target.value)}
                placeholder="Name"
                className="rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
              />
              <input
                required
                value={contactPhone}
                onChange={(event) => setContactPhone(event.target.value)}
                placeholder="Phone"
                inputMode="tel"
                className="rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
              />
              <input
                value={contactRelation}
                onChange={(event) => setContactRelation(event.target.value)}
                placeholder="Relationship"
                className="rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
              />
              <button
                type="submit"
                disabled={saving}
                className="rounded-2xl gradient-iris px-6 py-3 text-xs font-bold uppercase tracking-widest text-primary-foreground sm:col-span-3 disabled:opacity-50"
              >
                {saving ? "Saving…" : "Add trusted contact"}
              </button>
            </form>
            {error ? <p className="mt-3 text-sm text-emergency">{error}</p> : null}
          </div>

          <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
            <h2 className="mb-2 font-display text-2xl italic">Latest community reports</h2>
            <p className="mb-6 text-sm text-muted-foreground">
              Anonymous reports filed by other women, newest first.
            </p>
            <div className="space-y-3">
              {reports.isLoading ? (
                <p className="text-sm text-muted-foreground">Loading…</p>
              ) : reports.data?.length ? (
                reports.data.map((report) => (
                  <article
                    key={report.id}
                    className="rounded-2xl border-l-4 border-primary bg-background p-5"
                  >
                    <p className="text-[10px] font-bold uppercase tracking-widest text-primary">
                      {report.category}
                    </p>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {report.description}
                    </p>
                    <p className="mt-3 text-[10px] uppercase tracking-widest text-muted-foreground">
                      {[report.location_text, report.city, report.state].filter(Boolean).join(" · ") ||
                        "Location not shared"}
                    </p>
                  </article>
                ))
              ) : (
                <p className="rounded-2xl border border-dashed border-border p-5 text-sm text-muted-foreground">
                  No reports yet.
                </p>
              )}
            </div>
            <Link
              to="/report"
              className="mt-6 inline-block text-xs font-bold uppercase tracking-widest text-primary"
            >
              File a report →
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl rounded-3xl border border-border bg-card p-8 shadow-soft">
          <h2 className="mb-2 font-display text-2xl italic">Know your rights today</h2>
          <p className="mb-6 text-sm text-muted-foreground">
            Each brief is rebuilt live from NALSA, NCW, WCD and India Code, then written in{" "}
            {languageName(language)}.
          </p>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {briefTopics.map((topic) => (
              <Link
                key={topic.id}
                to="/rights"
                hash={topic.id}
                className="group rounded-2xl border border-border bg-background p-6 transition-all hover:-translate-y-1 hover:shadow-lift"
              >
                <p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-primary">
                  {topic.area}
                </p>
                <h3 className="mb-2 font-semibold">{topic.title}</h3>
                <p className="text-xs leading-relaxed text-muted-foreground">{topic.law}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
