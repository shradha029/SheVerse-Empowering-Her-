export type GovSource = {
  id: string;
  label: string;
  authority: string;
  url: string;
  topics: string[];
};

/**
 * Whitelist of official Indian government pages used for live retrieval.
 * Nothing outside this list is ever fetched for an assistant answer.
 */
export const govSources: GovSource[] = [
  {
    id: "ncw-helplines",
    label: "National Commission for Women — helplines & complaint routes",
    authority: "National Commission for Women",
    url: "https://ncw.gov.in/helplines/",
    topics: ["helpline", "complaint", "harassment", "ncw", "number", "support", "domestic"],
  },
  {
    id: "ncw-home",
    label: "National Commission for Women — notices & advisories",
    authority: "National Commission for Women",
    url: "https://ncw.gov.in/",
    topics: ["ncw", "advisory", "notice", "rights", "women"],
  },
  {
    id: "wcd-legislations",
    label: "Ministry of Women & Child Development — Acts and rules",
    authority: "Ministry of Women and Child Development",
    url: "https://wcd.gov.in/act-rules",
    topics: ["act", "law", "rules", "domestic violence", "dowry", "posh", "workplace", "maternity"],
  },
  {
    id: "wcd-schemes",
    label: "Ministry of Women & Child Development — schemes for women",
    authority: "Ministry of Women and Child Development",
    url: "https://wcd.gov.in/schemes-listing/2405",
    topics: ["scheme", "one stop centre", "shelter", "support", "sakhi", "benefit"],
  },
  {
    id: "nalsa-services",
    label: "NALSA — free legal aid services and eligibility",
    authority: "National Legal Services Authority",
    url: "https://nalsa.gov.in/services/legal-aid/legal-services",
    topics: ["legal aid", "lawyer", "free", "court", "nalsa", "eligibility", "case"],
  },
  {
    id: "nalsa-women",
    label: "NALSA — schemes for women and children",
    authority: "National Legal Services Authority",
    url: "https://nalsa.gov.in/services/legal-aid",
    topics: ["legal aid", "women", "child", "scheme", "rights"],
  },
  {
    id: "cybercrime",
    label: "National Cyber Crime Reporting Portal — how to report",
    authority: "Ministry of Home Affairs",
    url: "https://cybercrime.gov.in/Webform/Crime_AuthoLogin.aspx",
    topics: ["cyber", "online", "stalking", "obscene", "photo", "blackmail", "report", "internet"],
  },
  {
    id: "indiacode-posh",
    label: "India Code — Sexual Harassment of Women at Workplace Act, 2013",
    authority: "India Code (Legislative Department)",
    url: "https://www.indiacode.nic.in/handle/123456789/2104",
    topics: ["posh", "workplace", "harassment", "internal committee", "office", "employer", "act"],
  },
  {
    id: "indiacode-dv",
    label: "India Code — Protection of Women from Domestic Violence Act, 2005",
    authority: "India Code (Legislative Department)",
    url: "https://www.indiacode.nic.in/handle/123456789/2021",
    topics: ["domestic violence", "husband", "in-laws", "protection order", "residence", "act"],
  },
  {
    id: "mha-police",
    label: "Ministry of Home Affairs — police & emergency response (ERSS 112)",
    authority: "Ministry of Home Affairs",
    url: "https://www.mha.gov.in/en/divisionofmha/women-safety-division",
    topics: ["police", "112", "erss", "station", "emergency", "safe city", "women safety"],
  },
  {
    id: "data-gov-police",
    label: "data.gov.in — open datasets on police stations",
    authority: "Open Government Data Platform India",
    url: "https://www.data.gov.in/search?title=police%20station",
    topics: ["police station", "dataset", "nearby", "location", "district", "data"],
  },
  {
    id: "nalsa-lok-adalat",
    label: "NALSA — Lok Adalat and mediation for quick settlement",
    authority: "National Legal Services Authority",
    url: "https://nalsa.gov.in/lok-adalat",
    topics: ["lok adalat", "settlement", "mediation", "compromise", "maintenance", "quick"],
  },
  {
    id: "nalsa-helpline",
    label: "NALSA — legal services helpline 15100 and how to apply",
    authority: "National Legal Services Authority",
    url: "https://nalsa.gov.in/contact-us",
    topics: ["15100", "helpline", "apply", "district legal services", "dlsa", "contact"],
  },
  {
    id: "nalsa-victim-compensation",
    label: "NALSA — victim compensation schemes for women",
    authority: "National Legal Services Authority",
    url: "https://nalsa.gov.in/services/victim-compensation-scheme",
    topics: ["compensation", "victim", "acid attack", "rape", "trafficking", "relief", "fund"],
  },
  {
    id: "indiacode-dowry",
    label: "India Code — Dowry Prohibition Act, 1961",
    authority: "India Code (Legislative Department)",
    url: "https://www.indiacode.nic.in/handle/123456789/1522",
    topics: ["dowry", "demand", "gift", "marriage", "streedhan", "in-laws"],
  },
  {
    id: "indiacode-maternity",
    label: "India Code — Maternity Benefit Act, 1961",
    authority: "India Code (Legislative Department)",
    url: "https://www.indiacode.nic.in/handle/123456789/1541",
    topics: ["maternity", "leave", "pregnant", "employer", "nursing", "benefit", "job"],
  },
  {
    id: "indiacode-hsa",
    label: "India Code — Hindu Succession Act, 1956 (property rights)",
    authority: "India Code (Legislative Department)",
    url: "https://www.indiacode.nic.in/handle/123456789/1865",
    topics: ["property", "inheritance", "ancestral", "succession", "daughter", "coparcener", "share"],
  },
  {
    id: "indiacode-equal-remuneration",
    label: "India Code — equal wages and the Code on Wages",
    authority: "India Code (Legislative Department)",
    url: "https://www.indiacode.nic.in/handle/123456789/2154",
    topics: ["equal pay", "wages", "salary", "remuneration", "discrimination", "work"],
  },
  {
    id: "indiacode-child-marriage",
    label: "India Code — Prohibition of Child Marriage Act, 2006",
    authority: "India Code (Legislative Department)",
    url: "https://www.indiacode.nic.in/handle/123456789/2055",
    topics: ["child marriage", "minor", "age", "underage", "annul", "forced marriage"],
  },
  {
    id: "indiacode-mtp",
    label: "India Code — Medical Termination of Pregnancy Act",
    authority: "India Code (Legislative Department)",
    url: "https://www.indiacode.nic.in/handle/123456789/1593",
    topics: ["abortion", "termination", "pregnancy", "mtp", "consent", "gestation"],
  },
  {
    id: "shebox",
    label: "SHe-Box — central portal to file a workplace harassment complaint",
    authority: "Ministry of Women and Child Development",
    url: "https://shebox.wcd.gov.in/",
    topics: ["shebox", "workplace", "complaint", "posh", "online complaint", "employer"],
  },
  {
    id: "ncw-complaint",
    label: "NCW — online complaint registration and status",
    authority: "National Commission for Women",
    url: "https://ncwapps.nic.in/onlinecomplaintsv2/",
    topics: ["ncw complaint", "register", "status", "online", "grievance"],
  },
  {
    id: "wcd-one-stop-centre",
    label: "Mission Shakti / One Stop Centre — Sakhi shelter and support",
    authority: "Ministry of Women and Child Development",
    url: "https://missionshakti.wcd.gov.in/",
    topics: ["one stop centre", "sakhi", "shelter", "mission shakti", "counselling", "support"],
  },
  {
    id: "mha-cyber-safety",
    label: "MHA Cyber Safety — cyber crime awareness for women",
    authority: "Ministry of Home Affairs",
    url: "https://cybercrime.gov.in/Webform/CrimeCatDes.aspx",
    topics: ["cyber", "sextortion", "morphed", "social media", "fake profile", "revenge"],
  },
  {
    id: "ecourts",
    label: "eCourts — case status and hearing dates",
    authority: "Department of Justice",
    url: "https://services.ecourts.gov.in/ecourtindia_v6/",
    topics: ["case status", "court", "hearing", "cnr", "judgment", "next date"],
  },
  {
    id: "doj-legal-aid",
    label: "Department of Justice — Tele-Law and Nyaya Bandhu legal help",
    authority: "Department of Justice",
    url: "https://doj.gov.in/tele-law/",
    topics: ["tele-law", "nyaya bandhu", "advice", "csc", "village", "free advice"],
  },
];

export function pickSources(query: string, limit = 4): GovSource[] {
  const q = query.toLowerCase();
  const scored = govSources.map((source) => {
    let score = 0;
    for (const topic of source.topics) if (q.includes(topic)) score += topic.length;
    return { source, score };
  });
  const hits = scored
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.source);
  if (hits.length >= limit) return hits.slice(0, limit);
  const fallback = govSources.filter((source) => !hits.includes(source));
  return [...hits, ...fallback].slice(0, limit);
}
