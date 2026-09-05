import { pickSources, type GovSource } from "./gov-sources";

export type Passage = {
  text: string;
  sourceId: string;
  sourceLabel: string;
  authority: string;
  url: string;
  score: number;
};

const STOP_WORDS = new Set([
  "the","a","an","and","or","of","to","in","for","on","is","are","was","were","be","my","me","i",
  "what","which","how","do","does","can","should","if","it","that","this","with","at","by","from",
  "about","as","you","your","we","they","them","there","their","have","has","not","but","so","any",
]);

function tokenize(input: string): string[] {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 2 && !STOP_WORDS.has(token));
}

function htmlToText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<\/(p|div|li|tr|h[1-6]|section)>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/[ \t\u00a0]+/g, " ")
    .replace(/\n{2,}/g, "\n")
    .trim();
}

function chunk(text: string, size = 900, overlap = 150): string[] {
  const chunks: string[] = [];
  for (let start = 0; start < text.length; start += size - overlap) {
    const slice = text.slice(start, start + size).trim();
    if (slice.length > 200) chunks.push(slice);
    if (chunks.length >= 40) break;
  }
  return chunks;
}

async function fetchSource(source: GovSource): Promise<string | null> {
  try {
    const response = await fetch(source.url, {
      headers: {
        "User-Agent": "SheVerse/1.0 (women safety assistant; official-source retrieval)",
        Accept: "text/html,application/xhtml+xml",
      },
      signal: AbortSignal.timeout(9000),
    });
    if (!response.ok) return null;
    const body = await response.text();
    return htmlToText(body);
  } catch {
    return null;
  }
}

/** Live RAG retrieval: fetch official pages now, chunk them, rank against the question. */
export async function retrieveOfficialPassages(
  question: string,
  topK = 6,
): Promise<{ passages: Passage[]; attempted: GovSource[]; reached: GovSource[] }> {
  const attempted = pickSources(question, 4);
  const queryTokens = tokenize(question);
  const results = await Promise.all(
    attempted.map(async (source) => ({ source, text: await fetchSource(source) })),
  );

  const passages: Passage[] = [];
  const reached: GovSource[] = [];

  for (const { source, text } of results) {
    if (!text) continue;
    reached.push(source);
    for (const piece of chunk(text)) {
      const pieceLower = piece.toLowerCase();
      let score = 0;
      for (const token of queryTokens) {
        const occurrences = pieceLower.split(token).length - 1;
        if (occurrences > 0) score += Math.min(occurrences, 3) * (token.length > 5 ? 2 : 1);
      }
      if (score > 0) {
        passages.push({
          text: piece,
          sourceId: source.id,
          sourceLabel: source.label,
          authority: source.authority,
          url: source.url,
          score,
        });
      }
    }
  }

  passages.sort((a, b) => b.score - a.score);

  // Keep at most 2 passages per source so one page cannot dominate the context.
  const perSource = new Map<string, number>();
  const selected: Passage[] = [];
  for (const passage of passages) {
    const used = perSource.get(passage.sourceId) ?? 0;
    if (used >= 2) continue;
    perSource.set(passage.sourceId, used + 1);
    selected.push(passage);
    if (selected.length >= topK) break;
  }

  return { passages: selected, attempted, reached };
}
