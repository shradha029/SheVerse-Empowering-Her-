import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { findNearbyHelp, type NearbyPlace } from "@/lib/live-data.functions";

export const Route = createFileRoute("/_authenticated/nearby")({
  head: () => ({
    meta: [
      { title: "Nearby Police Stations & Hospitals — SheVerse" },
      {
        name: "description",
        content:
          "Find the closest police stations, hospitals and 24-hour pharmacies in real time, with phone numbers, distances and one-tap directions.",
      },
      { property: "og:title", content: "Nearby Police Stations & Hospitals — SheVerse" },
      {
        property: "og:description",
        content:
          "Live lookup of the nearest police stations, casualty wards and pharmacies around any place in India.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NearbyPage,
});

const kinds = [
  { id: "police", label: "Police stations" },
  { id: "hospital", label: "Hospitals" },
  { id: "pharmacy", label: "Pharmacies" },
] as const;

function NearbyPage() {
  const [kind, setKind] = useState<"police" | "hospital" | "pharmacy">("police");
  const [place, setPlace] = useState("");
  const [origin, setOrigin] = useState<string | null>(null);
  const [places, setPlaces] = useState<NearbyPlace[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run(payload: {
    place?: string;
    latitude?: number;
    longitude?: number;
    kind: "police" | "hospital" | "pharmacy";
  }) {
    setBusy(true);
    setError(null);
    try {
      const result = await findNearbyHelp({ data: payload });
      setOrigin(result.origin.label);
      setPlaces(result.places);
      if (result.places.length === 0) {
        setError("Nothing found within 6 km. Try a nearby landmark or a larger area.");
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The live lookup failed. Try again.");
    } finally {
      setBusy(false);
    }
  }

  function useMyLocation() {
    setError(null);
    if (!navigator.geolocation) {
      setError("This browser cannot share location. Type a place instead.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) =>
        void run({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          kind,
        }),
      () => setError("Location was not shared. Type a place instead."),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="px-6 pb-14 pt-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
            Live Directory
          </p>
          <h1 className="max-w-3xl font-display text-5xl leading-[0.95] tracking-tighter md:text-7xl">
            The nearest open door, <span className="italic text-primary">right now.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-muted-foreground">
            A live lookup of police stations, casualty wards and pharmacies around you — with the
            phone number and directions on the same card.
          </p>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-soft md:p-8">
            <div className="mb-6 inline-flex flex-wrap rounded-full border border-border p-1">
              {kinds.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setKind(item.id)}
                  className={`rounded-full px-6 py-2 text-xs font-bold uppercase tracking-widest transition-all ${
                    kind === item.id
                      ? "gradient-iris text-primary-foreground"
                      : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <form
              className="grid gap-4 md:grid-cols-[1.6fr_auto_auto]"
              onSubmit={(event) => {
                event.preventDefault();
                if (place.trim()) void run({ place: place.trim(), kind });
              }}
            >
              <input
                value={place}
                onChange={(event) => setPlace(event.target.value)}
                placeholder="Area, landmark or city — e.g. Kothrud, Pune"
                className="rounded-2xl border border-border bg-background px-5 py-4 text-sm outline-none focus:border-primary"
              />
              <button
                type="submit"
                disabled={busy || !place.trim()}
                className="rounded-2xl gradient-iris px-8 py-4 text-xs font-bold uppercase tracking-widest text-primary-foreground shadow-soft transition-all hover:shadow-lift disabled:opacity-50"
              >
                {busy ? "Searching…" : "Search"}
              </button>
              <button
                type="button"
                onClick={useMyLocation}
                disabled={busy}
                className="rounded-2xl border border-border px-8 py-4 text-xs font-bold uppercase tracking-widest transition-colors hover:border-primary hover:text-primary disabled:opacity-50"
              >
                Use my location
              </button>
            </form>

            {origin ? (
              <p className="mt-4 text-xs text-muted-foreground">Searching around {origin}</p>
            ) : null}
            {error ? <p className="mt-4 text-sm text-emergency">{error}</p> : null}
          </div>

          {places.length > 0 ? (
            <div className="grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
              {places.map((item) => (
                <div key={item.id} className="bg-card p-8">
                  <p className="mb-2 text-xs font-bold text-primary">{item.distanceKm} km away</p>
                  <h2 className="mb-2 font-display text-xl italic">{item.name}</h2>
                  {item.address ? (
                    <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                      {item.address}
                    </p>
                  ) : null}
                  <div className="flex flex-wrap gap-3">
                    {item.phone ? (
                      <a
                        href={`tel:${item.phone.replace(/\s/g, "")}`}
                        className="rounded-full gradient-iris px-5 py-2 text-xs font-bold uppercase tracking-widest text-primary-foreground"
                      >
                        Call
                      </a>
                    ) : null}
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${item.latitude},${item.longitude}`}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="rounded-full border border-border px-5 py-2 text-xs font-bold uppercase tracking-widest transition-colors hover:border-primary hover:text-primary"
                    >
                      Directions
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-3xl border border-border p-8">
              <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-primary">
                Live, not cached
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Results are queried at the moment you search, so a newly opened station or a closed
                one is reflected the same day.
              </p>
            </div>
            <div className="rounded-3xl border border-border p-8">
              <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-primary">
                Official cross-check
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Ask the{" "}
                <a
                  href="/assistant"
                  className="underline decoration-dotted hover:text-primary"
                >
                  assistant
                </a>{" "}
                to pull the matching state police or district listing from official portals.
              </p>
            </div>
            <div className="rounded-3xl bg-emergency p-8 text-on-emergency">
              <p className="text-xs font-bold uppercase tracking-widest">Do not wait to search</p>
              <a href="tel:112" className="mt-2 block font-display text-5xl font-bold italic">
                112
              </a>
              <p className="mt-3 text-sm opacity-90">
                Emergency response reaches you faster than you can reach a station.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
