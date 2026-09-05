import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import logo from "@/assets/sheverse-logo.png";
import { LanguageSelect } from "@/components/LanguageSelect";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { supabase } from "@/integrations/supabase/client";
import { useLanguage } from "@/lib/use-language";
import { useSession } from "@/lib/use-session";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in or create your SheVerse account" },
      {
        name: "description",
        content:
          "Create a free SheVerse account to unlock your dashboard: trusted contacts, saved language, live legal briefs and one-tap helplines.",
      },
      { property: "og:title", content: "Sign in to SheVerse" },
      {
        property: "og:description",
        content:
          "One private account for safety, live government legal data and your trusted contacts.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const { session } = useSession();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [city, setCity] = useState("");
  const [language, setLanguage] = useLanguage();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (session) void navigate({ to: "/dashboard", replace: true });
  }, [session, navigate]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      if (mode === "signup") {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/dashboard`,
            data: { display_name: name },
          },
        });
        if (signUpError) throw signUpError;
        if (data.session && data.user) {
          await supabase.from("profiles").upsert({
            id: data.user.id,
            display_name: name || null,
            city: city || null,
            preferred_language: language,
          });
          void navigate({ to: "/dashboard", replace: true });
          return;
        }
        setNotice("Check your inbox to confirm the email address, then sign in.");
        return;
      }

      const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
      if (signInError) throw signInError;
      void navigate({ to: "/dashboard", replace: true });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not complete that request.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="gradient-veil px-6 pb-24 pt-20">
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
          <div>
            <img
              src={logo}
              alt="SheVerse logo — the letter S drawn as the silhouette of a woman"
              width={1024}
              height={1024}
              loading="lazy"
              className="mb-8 h-24 w-24 object-contain"
            />
            <h1 className="font-display text-5xl leading-[0.95] tracking-tighter md:text-6xl">
              Your account is <span className="italic text-primary">your shield.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
              Signing in unlocks the dashboard: trusted contacts ready to alert, live legal briefs in
              your language, and every helpline one tap away.
            </p>
            <ul className="mt-10 space-y-4 text-sm text-muted-foreground">
              {[
                "No public profile, no feed, no advertising.",
                "Only you can read your contacts and preferences.",
                "Community reports stay anonymous even when you are signed in.",
              ].map((item) => (
                <li key={item} className="flex gap-3 border-b border-border pb-4">
                  <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-border bg-card p-8 shadow-lift md:p-10">
            <div className="mb-8 flex gap-2 rounded-full border border-border p-1">
              {(["signin", "signup"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setMode(option)}
                  className={`flex-1 rounded-full px-4 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors ${
                    mode === option
                      ? "gradient-iris text-primary-foreground"
                      : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  {option === "signin" ? "Sign in" : "Create account"}
                </button>
              ))}
            </div>

            <form className="space-y-5" onSubmit={submit}>
              {mode === "signup" ? (
                <>
                  <Field label="Your name (or a name you choose)">
                    <input
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      className={inputClass}
                      placeholder="Aarti"
                      autoComplete="name"
                    />
                  </Field>
                  <Field label="City (optional)">
                    <input
                      value={city}
                      onChange={(event) => setCity(event.target.value)}
                      className={inputClass}
                      placeholder="Pune"
                    />
                  </Field>
                  <LanguageSelect
                    value={language}
                    onChange={setLanguage}
                    label="Preferred language"
                  />
                </>
              ) : null}

              <Field label="Email">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className={inputClass}
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </Field>
              <Field label="Password">
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className={inputClass}
                  placeholder="At least 6 characters"
                  autoComplete={mode === "signup" ? "new-password" : "current-password"}
                />
              </Field>

              {error ? <p className="text-sm text-emergency">{error}</p> : null}
              {notice ? <p className="text-sm text-primary">{notice}</p> : null}

              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-2xl gradient-iris px-6 py-4 text-sm font-bold uppercase tracking-widest text-primary-foreground shadow-soft transition-all hover:shadow-lift disabled:opacity-50"
              >
                {busy
                  ? "Please wait…"
                  : mode === "signin"
                    ? "Sign in to dashboard"
                    : "Create my account"}
              </button>
            </form>

            <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
              In danger right now? You do not need an account.{" "}
              <a href="tel:112" className="font-bold text-emergency">
                Call 112
              </a>{" "}
              or use the{" "}
              <Link to="/report" className="font-semibold text-primary">
                anonymous report
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

const inputClass =
  "w-full rounded-2xl border border-border bg-background px-5 py-3.5 text-sm outline-none focus:border-primary";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}
