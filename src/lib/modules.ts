export type ModuleEntry = {
  slug: string;
  title: string;
  category: "Safety" | "Rights" | "Platform" | "Live Data";
  summary: string;
  intro: string;
  points: { title: string; body: string }[];
  steps: string[];
  related: "/safety" | "/rights" | "/assistant" | "/report" | "/nearby";
};

export const modules: ModuleEntry[] = [
  {
    slug: "authentication",
    title: "Secure Authentication",
    category: "Platform",
    summary: "Biometric sign-in and encrypted identity so health and legal records stay private.",
    intro:
      "SheVerse assumes your phone may be shared, borrowed or taken. Identity is proven with a fingerprint or face, never with a password another person can watch you type.",
    points: [
      {
        title: "Biometric gate",
        body: "Health, legal and location history sit behind a device biometric lock that re-arms every time the app leaves the foreground.",
      },
      {
        title: "Silent notifications",
        body: "Cycle, pregnancy and alert notifications never render content on the lock screen — only a neutral app badge.",
      },
      {
        title: "Encrypted at rest",
        body: "Sensitive records are encrypted on the device; nothing readable is stored in plain text or synced without consent.",
      },
    ],
    steps: [
      "Verify a phone number once with an OTP.",
      "Enrol the device biometric as the daily unlock.",
      "Set a decoy PIN that opens a limited, contact-only view.",
    ],
    related: "/safety",
  },
  {
    slug: "safety",
    title: "Women's Safety Module",
    category: "Safety",
    summary: "Route risk checks, safe-travel timers and proactive alerts before a journey begins.",
    intro:
      "Most safety apps only react. The safety module works before anything happens: it reads the route you are about to take and warns you while you can still choose another one.",
    points: [
      {
        title: "Route risk score",
        body: "Streets are scored using community reports, lighting data and time of day, then shown as a simple safer-alternative suggestion.",
      },
      {
        title: "Safe-travel timer",
        body: "Set an expected arrival time. If you do not confirm arrival, trusted contacts are alerted automatically.",
      },
      {
        title: "Discreet check-ins",
        body: "A single volume press confirms you are fine, so a check-in never looks like you are using your phone.",
      },
    ],
    steps: [
      "Enter your destination before leaving.",
      "Pick the route SheVerse marks as safest for that hour.",
      "Confirm arrival, or let the timer escalate for you.",
    ],
    related: "/safety",
  },
  {
    slug: "emergency-sos",
    title: "Emergency SOS",
    category: "Safety",
    summary: "The core fail-safe — triggered by gesture, hardware button or voice phrase.",
    intro:
      "The SOS is designed for one hand, three seconds and no signal to spare. Nothing about it requires unlocking, typing or looking at the screen.",
    points: [
      {
        title: "Three triggers",
        body: "Triple-tap the power button, hold the in-app dial, or speak your private phrase — whichever is possible in the moment.",
      },
      {
        title: "Evidence capture",
        body: "Ambient audio recording starts immediately and streams to encrypted backup, so evidence survives even if the phone does not.",
      },
      {
        title: "Parallel dispatch",
        body: "Trusted contacts and the nearest authority are notified at the same time, with your live location attached.",
      },
    ],
    steps: [
      "Choose your triggers during setup.",
      "Trigger once — the alert leaves the device in under five seconds.",
      "Cancel with your biometric if it was accidental.",
    ],
    related: "/safety",
  },
  {
    slug: "live-location",
    title: "Live Location Sharing",
    category: "Safety",
    summary: "Real-time transit sharing with trusted contacts, ending automatically on arrival.",
    intro:
      "Sharing a moving journey is more useful than sharing a single pin. Contacts see where you are heading, how fast, and whether your battery will last.",
    points: [
      {
        title: "Journey, not a pin",
        body: "Route, ETA, speed and battery level travel together so a contact can judge whether something is wrong.",
      },
      {
        title: "Auto-expiry",
        body: "Sharing ends itself when you arrive, so you never leave a permanent trail on by accident.",
      },
      {
        title: "Low-signal mode",
        body: "Where data drops, SheVerse falls back to SMS pings with coordinates.",
      },
    ],
    steps: [
      "Start a journey and pick who can see it.",
      "Travel — updates send automatically.",
      "Arrive, and sharing closes on its own.",
    ],
    related: "/safety",
  },
  {
    slug: "trusted-contacts",
    title: "Trusted Contacts",
    category: "Safety",
    summary: "A private circle of five who receive one-tap alerts with your location attached.",
    intro:
      "A small, verified circle beats a long contact list. Five people, confirmed once, reachable instantly without searching.",
    points: [
      {
        title: "Verified once",
        body: "Each contact accepts an invite, so you know the alert will actually reach a working number.",
      },
      {
        title: "Escalation order",
        body: "Contacts are notified in the order you choose, then all at once if nobody responds within a minute.",
      },
      {
        title: "What they see",
        body: "Contacts only see location and alerts — never your health records or reports.",
      },
    ],
    steps: [
      "Invite up to five people.",
      "Order them by who is most likely to be nearby.",
      "Test the chain with a drill alert any time.",
    ],
    related: "/safety",
  },
  {
    slug: "gov-data-assistant",
    title: "Government Data Assistant",
    category: "Live Data",
    summary:
      "A chatbot that answers with live text pulled from official government sources, with citations.",
    intro:
      "Ask about a law, a helpline or the nearest police station and the assistant retrieves the answer from official government pages in real time, then answers only from what it retrieved — every claim carries the source link it came from.",
    points: [
      {
        title: "Retrieval-grounded (RAG)",
        body: "Official pages are fetched live, split into passages, ranked against your question, and the top passages become the only context the model may use.",
      },
      {
        title: "Official sources only",
        body: "The retrieval list is a whitelist of government domains — indiacode.nic.in, ncw.gov.in, wcd.nic.in, nalsa.gov.in, cybercrime.gov.in and data.gov.in.",
      },
      {
        title: "Citations, not claims",
        body: "Every answer ends with the source links used, so you can read the original notification yourself.",
      },
    ],
    steps: [
      "Ask a question by typing or speaking it.",
      "The assistant retrieves matching passages from official portals.",
      "Read the grounded answer and open the cited source.",
    ],
    related: "/assistant",
  },
  {
    slug: "voice-text-reporting",
    title: "Voice & Text Reporting",
    category: "Safety",
    summary: "Speak or type a concern — voice is transcribed instantly and filed anonymously.",
    intro:
      "Typing is not always possible. Hold the mic, say what happened in any words you like, and SheVerse transcribes it, structures it and files it as an anonymous report.",
    points: [
      {
        title: "Speak in your own words",
        body: "Voice notes are transcribed on the server; you review the transcript before anything is submitted.",
      },
      {
        title: "Typed reports too",
        body: "The same form accepts typed detail for when speaking aloud is unsafe.",
      },
      {
        title: "Still anonymous",
        body: "Reports carry category, place and time only — no name, number or account.",
      },
    ],
    steps: [
      "Choose voice or text.",
      "Record or type your concern, then check the transcript.",
      "Submit — it joins the community safety map.",
    ],
    related: "/report",
  },
  {
    slug: "legal-rights",
    title: "Legal Rights Framework",
    category: "Rights",
    summary: "Plain-language guides to constitutional protections, workplace and family law.",
    intro:
      "Rights only help when you can quote them. Each protection is written the way you would say it at a police station or an HR desk.",
    points: [
      {
        title: "Procedure, spelled out",
        body: "Who can record your statement, where, at what hour, and what a station cannot refuse.",
      },
      {
        title: "Workplace protections",
        body: "The PoSH Act in practice: Internal Committee mandates, timelines and retaliation safeguards.",
      },
      {
        title: "Home and property",
        body: "Protection orders, residence orders, maintenance and equal coparcenary inheritance rights.",
      },
    ],
    steps: [
      "Pick the situation you are in.",
      "Read the protection in plain language.",
      "Save or share the exact clause to cite.",
    ],
    related: "/rights",
  },
  {
    slug: "helplines",
    title: "Emergency Helpline Directory",
    category: "Rights",
    summary: "Offline-ready list of verified national and state support numbers.",
    intro:
      "Every number that puts a real person on the line, cached on the device so it works with no data and no signal.",
    points: [
      {
        title: "Verified, not scraped",
        body: "Numbers are checked against official sources and dated, so you know they still connect.",
      },
      {
        title: "Works offline",
        body: "The directory is cached locally and opens instantly, even in airplane mode.",
      },
      {
        title: "Tap to call",
        body: "One tap dials; no menus, no search, no scrolling.",
      },
    ],
    steps: [
      "Open the directory from the home screen.",
      "Pick the category — police, women's helpline, legal aid, mental health.",
      "Tap to dial.",
    ],
    related: "/rights",
  },
  {
    slug: "incident-reporting",
    title: "Community Incident Reporting",
    category: "Safety",
    summary: "Anonymous reports that build a shared map of unsafe streets and hotspots.",
    intro:
      "One woman's report becomes every woman's warning. Reports are anonymous, moderated, and turned into a safety layer other users read before travelling.",
    points: [
      {
        title: "Anonymous by default",
        body: "Reports carry no identity — only place, time and category.",
      },
      {
        title: "Moderated signal",
        body: "Duplicate and abusive reports are filtered so the map stays trustworthy.",
      },
      {
        title: "Feeds route scoring",
        body: "Every report improves the risk score used by the safety module and route suggestions.",
      },
    ],
    steps: [
      "Drop a pin where it happened.",
      "Pick a category and add optional detail.",
      "Submit — it appears on the map after moderation.",
    ],
    related: "/report",
  },
  {
    slug: "nearby-help",
    title: "Nearby Police & Hospitals",
    category: "Safety",
    summary: "Map view of the closest stations, hospitals and 24-hour safe havens.",
    intro:
      "In an emergency you need the nearest open door, not a list of search results. Distances are real travel distances, not straight lines.",
    points: [
      {
        title: "Sorted by travel time",
        body: "Stations, casualty wards and 24-hour pharmacies ranked by how long it actually takes to reach them.",
      },
      {
        title: "Offline cache",
        body: "The nearest twenty locations stay cached for the area you are in.",
      },
      {
        title: "One-tap navigation",
        body: "Directions and a call button on the same card.",
      },
    ],
    steps: [
      "Open Nearby Help.",
      "Choose police, hospital or safe haven.",
      "Call or navigate from the same card.",
    ],
    related: "/nearby",
  },
  {
    slug: "awareness",
    title: "Awareness & Education",
    category: "Rights",
    summary: "Reviewed articles on self-defence, consent, health literacy and reporting.",
    intro:
      "Short, practical reading — the kind you can finish on a commute and use the same week.",
    points: [
      {
        title: "Reporting literacy",
        body: "Zero-FIR rights, receipt copies and how to escalate when a station declines.",
      },
      {
        title: "Digital safety",
        body: "Detecting stalkerware, preserving screenshots as evidence, and reporting online abuse.",
      },
      {
        title: "Self-defence for escape",
        body: "Low-strength techniques taught with an emphasis on creating distance, not fighting.",
      },
    ],
    steps: [
      "Browse by topic or saved reading.",
      "Read in under five minutes.",
      "Share an article with someone who needs it.",
    ],
    related: "/rights",
  },
];

export function getModule(slug: string) {
  return modules.find((m) => m.slug === slug);
}
