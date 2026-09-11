# SheVerse — Empowering Her

An integrated safety, legal-awareness, and support platform for women in India, built as a B.Tech CSE final-year project (Semester VII) at G. B. Pant DSEU Campus, New Delhi (2023–2027).

**Team:** Geetika, Shradha Tiwari, Prerna Singh, Minal Ramesh Atram
**Guide:** Mrs. Sunita Kumari, Assistant Professor, CSE Department

**Live deployment:** https://she-verse-legal-assistant.vercel.app/
**Repository:** `github.com/shradha029/SheVerse-legal-Assistant`

---

## 1. What this project actually does

SheVerse's centerpiece is a **retrieval-augmented, multilingual, voice-enabled legal assistant** for women in India — the module this README documents in depth. Around it sit several supporting modules (rights library, nearby help, anonymous reporting, trusted contacts) that are fully functional, plus a couple of planned modules (Emergency SOS, Live Location Sharing) that are designed but not yet built — see [§5](#5-module-status-what-is-real-vs-planned) for an honest breakdown.

---

## 2. RAG Architecture

Unlike a typical RAG system that retrieves from a static, pre-embedded vector database, SheVerse retrieves **live** — it fetches real government web pages at the moment a question is asked, so answers reflect the current published wording rather than a snapshot that can go stale. A curated fallback library covers the gap when a live fetch fails.

### 2.1 End-to-end pipeline

```
                    ┌── Typed question ─────┐
                    │                        │
   User ────────────┤                        ├──▶ Question text
                    │                        │
                    └── Voice recording ─────┘
                              │
                    Gemini audio transcription
                    (native inline audio input,
                     no separate STT provider)
                              │
                              ▼
              ┌───────────────────────────────┐
              │   1. SOURCE SELECTION          │
              │   pickSources(question)        │
              │   keyword-scores the question  │
              │   against a 26-site whitelist  │
              │   of official .gov.in domains   │
              │   → top 4 relevant sources      │
              └───────────────┬────────────────┘
                              ▼
              ┌───────────────────────────────┐
              │   2. LIVE FETCH                │
              │   fetch() each selected URL     │
              │   right now, 9s timeout/site    │
              │   strip HTML → plain text       │
              └───────────────┬────────────────┘
                              ▼
              ┌───────────────────────────────┐
              │   3. CHUNK + RANK              │
              │   split into ~900-char chunks   │
              │   (150-char overlap), score      │
              │   each chunk by keyword overlap  │
              │   with the question, keep top    │
              │   passages (max 2 per source)    │
              └───────────────┬────────────────┘
                              ▼
                    passages found? ──── no ──┐
                              │ yes            ▼
                              │      ┌──────────────────────┐
                              │      │  FALLBACK             │
                              │      │  fuzzy-match question │
                              │      │  against SheVerse's   │
                              │      │  own curated library   │
                              │      │  (legal-library.ts)    │
                              │      │  — 15 hand-written     │
                              │      │  topics with entitle-  │
                              │      │  ments + first steps   │
                              │      └──────────┬─────────────┘
                              │                 │
                              ▼                 ▼
              ┌───────────────────────────────────────┐
              │   4. GROUNDED GENERATION                │
              │   Gemini 3.6 Flash, given:               │
              │   • the retrieved passages OR fallback   │
              │     library content (clearly labelled     │
              │     as one or the other)                  │
              │   • a system prompt requiring it to        │
              │     prefer retrieved text over its own      │
              │     memory, cite sources inline [1][2],      │
              │     admit what isn't confirmed, and answer   │
              │     in the user's selected language          │
              └───────────────┬─────────────────────────┘
                              ▼
              ┌───────────────────────────────┐
              │   5. RESPONSE                  │
              │   • answer text (markdown)      │
              │   • source cards with real URLs  │
              │     (only when genuinely live-    │
              │     retrieved — never fabricated) │
              │   • optional: read aloud via      │
              │     browser/OS text-to-speech      │
              └────────────────────────────────┘
```

### 2.2 Why live retrieval instead of a static vector database

A conventional RAG setup embeds a fixed document set once and searches it with vector similarity. That's faster and doesn't depend on external sites being up, but the tradeoff is staleness — if a helpline number or Section reference changes, the app keeps citing the old one until someone manually re-indexes.

SheVerse instead re-fetches the actual government page at question time, so:
- **Freshness**: an update to `nalsa.gov.in` or `wcd.gov.in` is reflected immediately, no re-indexing step
- **Traceability**: every citation is a real, clickable URL to the exact source page, not a chunk ID pointing into an opaque database
- **Cost**: no embedding pipeline, no vector database, no ongoing indexing cost — just a whitelist of 26 sources and keyword scoring

The tradeoff, and why the fallback exists: a live fetch can fail (site down, slow, blocks the request, or the question doesn't overlap the source's chosen keywords well). The **curated library fallback** exists specifically to catch this, so a network hiccup never means "the assistant has nothing to say" — it means "the assistant says it's using its own verified library instead of a fresh fetch," which is stated to the user, never hidden.

### 2.3 Multilingual handling

- 22 languages supported at launch: Including **English** and **Hindi** (हिन्दी), selectable in the UI
- The retrieval step (source selection, fetching, chunking, keyword scoring) always operates in English — the underlying government sources are in English, so translating the retrieval step would just add a failure point for no benefit
- Only the **final generation step** is language-aware: the system prompt instructs Gemini to write the entire answer in the selected language regardless of what language the question was asked in, while keeping Act names, section numbers, and helpline numbers in their official (unchanged) form
- Architecture supports adding more Indian languages later by extending the language selector and the system prompt's target-language instruction — no change needed to retrieval or the knowledge sources themselves

### 2.4 Voice handling

- **Speech-to-text**: audio is recorded in-browser, encoded to 16kHz mono WAV, and sent to Gemini directly as inline audio data — Gemini transcribes natively, so no separate speech-recognition provider or key is needed
- **Voice safety**: the recognized text is always shown to the user before it is submitted, so a mis-transcription of a legal term never silently reaches the RAG pipeline unreviewed
- **Text-to-speech**: answers can be read aloud using the browser/OS's built-in speech synthesis, in the same language as the answer
- Critically: voice is only ever an **input/output interface**. A voice question and a typed question that say the same thing hit the exact same retrieval-and-generation pipeline — there is no separate "voice answering system."

### 2.5 Key files

| File | Role |
|---|---|
| `src/lib/gov-sources.ts` | Whitelist of 26 official government URLs, each tagged with topic keywords |
| `src/lib/rag.server.ts` | Live fetch, HTML-to-text, chunking, and keyword-based passage ranking |
| `src/lib/legal-library.ts` | 15 hand-curated legal topics (used both for the Rights page and as the RAG fallback) |
| `src/lib/gemini.server.ts` | Direct Gemini API client — chat generation and native audio transcription |
| `src/lib/legal.server.ts` | Builds a structured legal brief for one topic (live retrieval + fallback + generation) |
| `src/lib/live-data.functions.ts` | The general assistant's server function — same pipeline, free-form questions |

---

## 3. Tech stack

- **Frontend**: React 19, TanStack Start + TanStack Router, Tailwind CSS, shadcn/ui
- **Backend**: TanStack Start server functions (Nitro), running on Vercel
- **Database/Auth**:Supabase (Postgres with Row Level Security, email/password auth with confirmation)
- **AI**: Google Gemini API (`gemini-3.6-flash`) — chat generation and audio transcription
- **Maps/nearby data**: OpenStreetMap Overpass API + Nominatim (no key required)

---

## 4. Setup

```bash
git clone https://github.com/shradha029/SheVerse-legal-Assistant.git
cd SheVerse-legal-Assistant
npm install
```

Create a `.env` file in the project root (never commit this — it's already git-ignored) with:

```env
GEMINI_API_KEY="your_free_key_from_aistudio.google.com"
SUPABASE_PROJECT_ID="..."
SUPABASE_PUBLISHABLE_KEY="..."
SUPABASE_URL="..."
VITE_SUPABASE_PROJECT_ID="..."
VITE_SUPABASE_PUBLISHABLE_KEY="..."
VITE_SUPABASE_URL="..."
```

```bash
npm run dev
```

## 5. Module status: what is real vs. planned

| Module | Status |
|---|---|
| Government Data Assistant (this document) | **Live** — real retrieval, real generation |
| Legal Rights Library | **Live** — 15 topics, live brief generation per topic |
| Nearby Police/Hospitals/Pharmacies | **Live** — real OpenStreetMap lookup |
| Anonymous Voice/Text Reporting | **Live** — saves to Supabase, voice via Gemini |
| Trusted Contacts / Dashboard | **Live** — requires Supabase auth login |
| Emergency SOS | **Planned** — UI describes the concept; no trigger/alert-dispatch backend yet |
| Live Location Sharing | **Planned** — same as above; needs background location + push/SMS infrastructure |

## 6. Security notes

- Supabase tables use Row Level Security: a user can only ever read/write their own `trusted_contacts` and `profiles` rows (enforced at the database level, not just hidden in the UI)
- `incident_reports` is intentionally public/anonymous by design (no `user_id` column) — users should avoid including identifying details in free-text descriptions
- `GEMINI_API_KEY` is used server-side only and is never exposed to the browser bundle

## 7. Limitations to disclose in your viva

- Legal citations are paraphrased for clarity, not verbatim reproductions of the Gazette — cross-check specifics against [India Code](https://www.indiacode.nic.in) before treating any answer as final legal advice
- This is a legal-awareness tool, not a substitute for a lawyer — every generated answer says so
- Live retrieval depends on target government sites being reachable; the curated-library fallback mitigates but does not eliminate this
