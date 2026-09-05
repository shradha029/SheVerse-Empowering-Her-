import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { chatComplete, transcribeAudio } from "./gemini.server";
import { languageCodes, languageName } from "./languages";
import { buildLegalBrief, type LegalBrief } from "./legal.server";
import { legalTopics, type LegalTopic } from "./legal-library";
import { retrieveOfficialPassages } from "./rag.server";

const ChatInput = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1).max(4000),
      }),
    )
    .min(1)
    .max(20),
  language: z.string().refine((code) => languageCodes.includes(code)).default("en"),
});

export type AssistantSource = { label: string; authority: string; url: string };
export type AssistantReply = {
  answer: string;
  sources: AssistantSource[];
  grounded: boolean;
};

/**
 * When live retrieval comes back empty, find the closest matching topic in
 * SheVerse's own curated legal library (legal-library.ts) instead of leaving
 * Gemini with zero grounding. Read-only against legal-library.ts — matches
 * against its existing `query`/`title`/`summary` fields, adds nothing to it.
 */
function findFallbackTopic(question: string): LegalTopic | null {
  const words = question.toLowerCase().split(/\s+/).filter((w) => w.length > 3);
  let best: LegalTopic | null = null;
  let bestScore = 0;
  for (const topic of legalTopics) {
    const haystack = `${topic.title} ${topic.query} ${topic.summary}`.toLowerCase();
    let score = 0;
    for (const word of words) if (haystack.includes(word)) score += word.length;
    if (score > bestScore) {
      bestScore = score;
      best = topic;
    }
  }
  // Require a reasonably confident match — don't force-fit an unrelated topic.
  return bestScore >= 8 ? best : null;
}

export const askOfficialAssistant = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => ChatInput.parse(input))
  .handler(async ({ data }): Promise<AssistantReply> => {
    const lastUser = [...data.messages].reverse().find((m) => m.role === "user");
    const question = lastUser?.content ?? "";

    const { passages, reached } = await retrieveOfficialPassages(question);

    const context = passages
      .map(
        (passage, index) =>
          `[${index + 1}] ${passage.authority} — ${passage.sourceLabel}\nURL: ${passage.url}\n${passage.text}`,
      )
      .join("\n\n---\n\n");

    const fallbackTopic = passages.length === 0 ? findFallbackTopic(question) : null;
    const fallbackContext = fallbackTopic
      ? [
          `${fallbackTopic.authority} — ${fallbackTopic.title} (${fallbackTopic.law})`,
          `Summary: ${fallbackTopic.summary}`,
          `Entitlements: ${fallbackTopic.entitlements.join("; ")}`,
          `First steps: ${fallbackTopic.firstSteps.join("; ")}`,
        ].join("\n")
      : "";

    const system = [
      "You are the SheVerse Government Data Assistant for women in India.",
      "You answer questions about legal rights, police procedure, complaint routes, helplines and where to get help.",
      "You are given RETRIEVED CONTEXT fetched live from official government portals just now.",
      "Rules:",
      "1. Prefer the retrieved context over your own memory. Quote the specific provision or helpline when the context contains it.",
      "2. If the context does not cover the question, say plainly which part is not confirmed by the retrieved sources before giving general guidance.",
      "3. Cite the numbered sources inline like [1], [2].",
      "4. Be brief, practical and calm. Use short markdown sections and bullet points.",
      "5. Never give medical diagnosis. For immediate danger, tell her to call 112 or 1091 first.",
      "6. You are not a lawyer; note that a legal aid lawyer via NALSA is free.",
      `7. Write the entire reply in ${languageName(data.language)}, no matter which language the question used. Keep Act names, section numbers and helpline numbers in their official form.`,
      context
        ? `RETRIEVED CONTEXT (live, official):\n\n${context}`
        : fallbackContext
          ? `RETRIEVED CONTEXT: the live government pages could not be reached just now. Use SheVerse's own curated legal library below instead, and say plainly that this is from the app's curated library rather than freshly retrieved.\n\nCURATED LIBRARY CONTEXT:\n${fallbackContext}`
          : "RETRIEVED CONTEXT: none of the official pages could be reached right now — say so and answer only with careful general guidance plus the official portal names to check.",
    ].join("\n");

    const answer = await chatComplete(system, data.messages, { temperature: 0.2 });


    const seen = new Set<string>();
    const sources: AssistantSource[] = [];
    for (const passage of passages) {
      if (seen.has(passage.url)) continue;
      seen.add(passage.url);
      sources.push({ label: passage.sourceLabel, authority: passage.authority, url: passage.url });
    }
    if (sources.length === 0) {
      for (const source of reached) {
        sources.push({ label: source.label, authority: source.authority, url: source.url });
      }
    }

    return { answer, sources, grounded: passages.length > 0 };
  });

const LegalBriefInput = z.object({
  topicId: z.string().min(2).max(60),
  language: z.string().refine((code) => languageCodes.includes(code)).default("en"),
});

export const fetchLegalBrief = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => LegalBriefInput.parse(input))
  .handler(
    async ({ data }): Promise<LegalBrief> => buildLegalBrief(data.topicId, data.language),
  );

const TranscribeInput = z.object({
  audioBase64: z.string().min(100),
  mimeType: z.string().min(3).max(80),
});

export const transcribeConcern = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => TranscribeInput.parse(input))
  .handler(async ({ data }): Promise<{ text: string }> => {
    const binary = Uint8Array.from(atob(data.audioBase64), (char) => char.charCodeAt(0));
    if (binary.byteLength < 2048) {
      throw new Error("That recording was empty — please record again and speak clearly.");
    }

    // Gemini accepts audio natively as inline base64 data — no separate
    // transcription provider needed, same GEMINI_API_KEY covers this.
    const text = await transcribeAudio(data.audioBase64, data.mimeType);
    return { text };
  });

const NearbyInput = z.object({
  place: z.string().max(160).optional(),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  kind: z.enum(["police", "hospital", "pharmacy"]),
});

export type NearbyPlace = {
  id: string;
  name: string;
  kind: string;
  distanceKm: number;
  phone: string | null;
  address: string | null;
  latitude: number;
  longitude: number;
};

const OVERPASS_FILTERS: Record<string, string> = {
  police: 'node["amenity"="police"]',
  hospital: 'node["amenity"="hospital"]',
  pharmacy: 'node["amenity"="pharmacy"]',
};

function distanceKm(aLat: number, aLon: number, bLat: number, bLon: number): number {
  const toRad = (value: number) => (value * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(bLat - aLat);
  const dLon = toRad(bLon - aLon);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(aLat)) * Math.cos(toRad(bLat)) * Math.sin(dLon / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)) * 10) / 10;
}

export const findNearbyHelp = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => NearbyInput.parse(input))
  .handler(
    async ({
      data,
    }): Promise<{ origin: { label: string; latitude: number; longitude: number }; places: NearbyPlace[] }> => {
      let latitude = data.latitude;
      let longitude = data.longitude;
      let label = "Your location";

      if ((latitude === undefined || longitude === undefined) && data.place) {
        const geo = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(data.place)}`,
          {
            headers: { "User-Agent": "SheVerse/1.0 (women safety directory)" },
            signal: AbortSignal.timeout(9000),
          },
        );
        if (!geo.ok) throw new Error("Could not look up that place right now. Try again.");
        const hits = (await geo.json()) as { lat: string; lon: string; display_name: string }[];
        const first = hits[0];
        if (!first) throw new Error(`No place found for "${data.place}".`);
        latitude = Number(first.lat);
        longitude = Number(first.lon);
        label = first.display_name;
      }

      if (latitude === undefined || longitude === undefined) {
        throw new Error("Enter a place name or allow location access.");
      }

      const filter = OVERPASS_FILTERS[data.kind]!;
      const query = `[out:json][timeout:20];(${filter}(around:6000,${latitude},${longitude});${filter.replace("node", "way")}(around:6000,${latitude},${longitude}););out center 40;`;

      const response = await fetch("https://overpass-api.de/api/interpreter", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `data=${encodeURIComponent(query)}`,
        signal: AbortSignal.timeout(25000),
      });
      if (!response.ok) {
        throw new Error("The live map service is busy right now. Please try again in a moment.");
      }

      const payload = (await response.json()) as {
        elements?: {
          id: number;
          type: string;
          lat?: number;
          lon?: number;
          center?: { lat: number; lon: number };
          tags?: Record<string, string>;
        }[];
      };

      const places: NearbyPlace[] = (payload.elements ?? [])
        .map((element): NearbyPlace | null => {
          const lat = element.lat ?? element.center?.lat;
          const lon = element.lon ?? element.center?.lon;
          if (lat === undefined || lon === undefined) return null;
          const tags = element.tags ?? {};
          const addressParts = [
            tags["addr:housenumber"],
            tags["addr:street"],
            tags["addr:suburb"],
            tags["addr:city"],
          ].filter(Boolean);
          return {
            id: `${element.type}-${element.id}`,
            name: tags["name"] ?? tags["operator"] ?? `Unnamed ${data.kind}`,
            kind: data.kind,
            distanceKm: distanceKm(latitude!, longitude!, lat, lon),
            phone: tags["phone"] ?? tags["contact:phone"] ?? null,
            address: addressParts.length ? addressParts.join(", ") : null,
            latitude: lat,
            longitude: lon,
          };
        })
        .filter((place): place is NearbyPlace => place !== null)
        .sort((a, b) => a.distanceKm - b.distanceKm)
        .slice(0, 15);

      return { origin: { label, latitude, longitude }, places };
    },
  );
