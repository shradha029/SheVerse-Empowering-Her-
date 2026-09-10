import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { VoiceInput } from "@/components/VoiceInput";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/report")({
  head: () => ({
    meta: [
      { title: "Report a Concern by Voice or Text — SheVerse" },
      {
        name: "description",
        content:
          "Report harassment, stalking or an unsafe place anonymously. Speak it and SheVerse transcribes it, or type it — no name, no number, no account.",
      },
      { property: "og:title", content: "Report a Concern by Voice or Text — SheVerse" },
      {
        property: "og:description",
        content:
          "Anonymous incident reporting with voice transcription, feeding the community safety map.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReportPage,
});

const categories = [
  "Harassment / eve-teasing",
  "Stalking or being followed",
  "Unlit or unsafe street",
  "Public transport incident",
  "Workplace harassment",
  "Domestic violence",
  "Online / cyber abuse",
  "Other concern",
];

function ReportPage() {
  const [category, setCategory] = useState(categories[0]!);
  const [description, setDescription] = useState("");
  const [locationText, setLocationText] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [inputMode, setInputMode] = useState<"text" | "voice">("text");
  const [coords, setCoords] = useState<{ latitude: number; longitude: number } | null>(null);
  const [status, setStatus] = useState<"idle" | "saving" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  function useMyLocation() {
    setError(null);
    if (!navigator.geolocation) {
      setError("This browser cannot share location. Describe the place instead.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) =>
        setCoords({
          latitude: Number(position.coords.latitude.toFixed(5)),
          longitude: Number(position.coords.longitude.toFixed(5)),
        }),
      () => setError("Location was not shared. You can still describe the place."),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  async function submit() {
    if (description.trim().length < 10) {
      setError("Please add a little more detail so the report is useful to others.");
      return;
    }
    setError(null);
    setStatus("saving");
    const { error: insertError } = await supabase.from("incident_reports").insert({
      category,
      description: description.trim(),
      input_mode: inputMode,
      location_text: locationText.trim() || null,
      city: city.trim() || null,
      state: state.trim() || null,
      latitude: coords?.latitude ?? null,
      longitude: coords?.longitude ?? null,
    });
    if (insertError) {
      setStatus("idle");
      setError("The report could not be filed right now. Please try again.");
      return;
    }
    setStatus("done");
    setDescription("");
    setLocationText("");
    setCity("");
    setState("");
    setCoords(null);
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="px-6 pb-14 pt-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
            Voice &amp; Text Reporting
          </p>
          <h1 className="max-w-3xl font-display text-5xl leading-[0.95] tracking-tighter md:text-7xl">
            Say it out loud, <span className="italic text-primary">or type it quietly.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-muted-foreground">
            Two ways to report the same thing. Voice is transcribed for you and you approve the text
            before anything is filed — always anonymously.
          </p>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-soft md:p-10">
            <div className="mb-8 inline-flex rounded-full border border-border p-1">
              {(["text", "voice"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setInputMode(mode)}
                  className={`rounded-full px-6 py-2 text-xs font-bold uppercase tracking-widest transition-all ${
                    inputMode === mode
                      ? "gradient-iris text-primary-foreground"
                      : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  {mode === "text" ? "Type it" : "Speak it"}
                </button>
              ))}
            </div>

            <form
              className="space-y-6"
              onSubmit={(event) => {
                event.preventDefault();
                void submit();
              }}
            >
              <label className="block">
                <span className="mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  What happened
                </span>
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="w-full rounded-2xl border border-border bg-background px-5 py-4 text-sm outline-none focus:border-primary"
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              {inputMode === "voice" ? (
                <VoiceInput
                  label="Hold to record, tap again to stop"
                  onTranscript={(text) =>
                    setDescription((current) => (current ? `${current} ${text}` : text))
                  }
                />
              ) : null}

              <label className="block">
                <span className="mb-2 block text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  {inputMode === "voice" ? "Transcript — edit before submitting" : "Describe it"}
                </span>
                <textarea
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  rows={6}
                  placeholder="What happened, when, and anything that could warn another woman."
                  className="w-full resize-none rounded-2xl border border-border bg-background px-5 py-4 text-sm outline-none focus:border-primary"
                />
              </label>

              <div className="grid gap-4 md:grid-cols-2">
                <input
                  value={locationText}
                  onChange={(event) => setLocationText(event.target.value)}
                  placeholder="Street, landmark or stop"
                  className="rounded-2xl border border-border bg-background px-5 py-4 text-sm outline-none focus:border-primary"
                />
                <input
                  value={city}
                  onChange={(event) => setCity(event.target.value)}
                  placeholder="City"
                  className="rounded-2xl border border-border bg-background px-5 py-4 text-sm outline-none focus:border-primary"
                />
                <input
                  value={state}
                  onChange={(event) => setState(event.target.value)}
                  placeholder="State"
                  className="rounded-2xl border border-border bg-background px-5 py-4 text-sm outline-none focus:border-primary"
                />
                <button
                  type="button"
                  onClick={useMyLocation}
                  className="rounded-2xl border border-border px-5 py-4 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                >
                  {coords
                    ? `Pinned ${coords.latitude}, ${coords.longitude}`
                    : "Attach my current pin (optional)"}
                </button>
              </div>

              {error ? <p className="text-sm text-emergency">{error}</p> : null}
              {status === "done" ? (
                <p className="rounded-2xl border border-primary/40 bg-background p-5 text-sm text-primary">
                  Report filed anonymously. It joins the community safety layer after moderation —
                  thank you for warning the next woman.
                </p>
              ) : null}

              <button
                type="submit"
                disabled={status === "saving"}
                className="w-full rounded-2xl gradient-iris px-6 py-4 text-sm font-bold uppercase tracking-widest text-primary-foreground shadow-soft transition-all hover:shadow-lift disabled:opacity-50"
              >
                {status === "saving" ? "Filing…" : "Submit anonymous report"}
              </button>
            </form>
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
              <h2 className="mb-4 font-display text-2xl italic">What is stored</h2>
              <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                <li>Category, description, place and time.</li>
                <li>An optional map pin, only if you attach one.</li>
                <li>No name, phone number, email or account — ever.</li>
                <li>Voice audio is transcribed and never kept.</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-border p-8">
              <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-primary">
                Official reporting routes
              </h2>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <a
                    className="underline decoration-dotted hover:text-primary"
                    href="https://cybercrime.gov.in/"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Cyber Crime Reporting Portal (MHA)
                  </a>
                </li>
                <li>
                  <a
                    className="underline decoration-dotted hover:text-primary"
                    href="https://ncwapps.nic.in/onlinecomplaintsv2/"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    NCW online complaint
                  </a>
                </li>
                <li>
                  <a className="underline decoration-dotted hover:text-primary" href="tel:1091">
                    Women&apos;s helpline — 1091
                  </a>
                </li>
              </ul>
            </div>
            <div className="rounded-3xl bg-emergency p-8 text-on-emergency">
              <p className="text-xs font-bold uppercase tracking-widest">Immediate danger</p>
              <a href="tel:112" className="mt-2 block font-display text-5xl font-bold italic">
                112
              </a>
              <p className="mt-3 text-sm opacity-90">
                A SheVerse report is not an emergency call. Dial 112 first.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
