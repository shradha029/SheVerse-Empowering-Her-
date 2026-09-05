export type LegalTopic = {
  id: string;
  area: "Violence & abuse" | "Workplace" | "Family & property" | "Digital" | "Access to justice";
  title: string;
  law: string;
  summary: string;
  entitlements: string[];
  firstSteps: string[];
  authority: string;
  query: string;
};

/**
 * The SheVerse legal library. Each topic is a plain-language starting point;
 * the live brief fetches the current official wording from government portals.
 */
export const legalTopics: LegalTopic[] = [
  {
    id: "domestic-violence",
    area: "Violence & abuse",
    title: "Domestic violence at home",
    law: "Protection of Women from Domestic Violence Act, 2005",
    summary:
      "Covers physical, sexual, verbal, emotional and economic abuse by a husband, partner or any relative sharing the household.",
    entitlements: [
      "Protection order stopping further abuse and all contact",
      "Residence order — she cannot be thrown out of the shared home",
      "Monetary relief for maintenance, medical costs and lost earnings",
      "Custody order for children and free shelter through a One Stop Centre",
    ],
    firstSteps: [
      "Reach a Protection Officer, a service provider or the 181 helpline.",
      "File a Domestic Incident Report — no criminal case is required first.",
      "Ask the Magistrate for interim relief; orders can be passed within 60 days.",
    ],
    authority: "Ministry of Women and Child Development",
    query:
      "domestic violence act 2005 protection order residence order monetary relief protection officer procedure",
  },
  {
    id: "fir-police",
    area: "Violence & abuse",
    title: "Filing an FIR and dealing with the police",
    law: "Bharatiya Nagarik Suraksha Sanhita / CrPC safeguards for women",
    summary:
      "A cognisable offence must be registered. A refusal is itself a breach you can escalate — and several rules exist only to protect women complainants.",
    entitlements: [
      "Zero FIR at any station, irrespective of where the offence happened",
      "A free copy of the FIR, immediately",
      "Statement recorded by a woman officer, at her home if she prefers",
      "No arrest or summons of a woman between sunset and sunrise",
    ],
    firstSteps: [
      "Ask for the FIR in writing and keep the receipt.",
      "If refused, send the complaint to the Superintendent of Police.",
      "Still refused? Move the Magistrate under the private-complaint route.",
    ],
    authority: "Ministry of Home Affairs",
    query: "FIR registration refusal zero FIR women statement female officer night arrest rules",
  },
  {
    id: "sexual-assault",
    area: "Violence & abuse",
    title: "Sexual assault and rape survivor rights",
    law: "Bharatiya Nyaya Sanhita, POCSO Act, victim compensation schemes",
    summary:
      "A survivor is entitled to free treatment, a dignified medical examination and compensation — regardless of whether she files a case.",
    entitlements: [
      "Free, immediate medical treatment at any hospital, public or private",
      "Medical examination by or in the presence of a woman doctor with consent",
      "In-camera trial and a bar on publishing her identity",
      "Interim and final compensation from the state victim compensation fund",
    ],
    firstSteps: [
      "Go to any hospital first — treatment cannot be refused or delayed for police formalities.",
      "Ask for a support person and a lawyer through the legal services authority.",
      "Apply for interim compensation while the case is pending.",
    ],
    authority: "National Legal Services Authority",
    query: "victim compensation scheme rape survivor free medical treatment in-camera trial rights",
  },
  {
    id: "dowry",
    area: "Family & property",
    title: "Dowry demands and cruelty",
    law: "Dowry Prohibition Act, 1961",
    summary:
      "Giving, taking or demanding dowry is punishable. Streedhan — everything gifted to her — remains her exclusive property.",
    entitlements: [
      "Return of all streedhan, including jewellery held by in-laws",
      "Criminal action for demands made before, during or after marriage",
      "Protection from harassment linked to a demand",
    ],
    firstSteps: [
      "Write down every demand with dates, witnesses and amounts.",
      "Complain to the Dowry Prohibition Officer or the local police.",
      "File a parallel claim for the recovery of streedhan.",
    ],
    authority: "India Code (Legislative Department)",
    query: "dowry prohibition act demand streedhan return offence punishment officer",
  },
  {
    id: "posh",
    area: "Workplace",
    title: "Sexual harassment at the workplace",
    law: "Sexual Harassment of Women at Workplace (PoSH) Act, 2013",
    summary:
      "Every workplace with ten or more employees must have an Internal Committee. It covers interns, domestic workers and the informal sector too.",
    entitlements: [
      "Complaint to the Internal Committee within three months, extendable",
      "Interim relief: transfer, leave, or stopping the respondent's reporting line",
      "Conciliation if she chooses it — never money in place of an inquiry",
      "Inquiry completed in 90 days, action within 60 days of the report",
    ],
    firstSteps: [
      "File in writing with the Internal Committee, or on SHe-Box if none exists.",
      "Ask for the Local Committee if the respondent is the employer.",
      "Keep every message, roster and email as evidence.",
    ],
    authority: "Ministry of Women and Child Development",
    query: "PoSH Act internal committee complaint timeline inquiry local committee she-box procedure",
  },
  {
    id: "maternity",
    area: "Workplace",
    title: "Maternity leave and job protection",
    law: "Maternity Benefit Act, 1961 (as amended 2017)",
    summary:
      "Paid leave, crèche access and protection from dismissal are statutory entitlements, not employer favours.",
    entitlements: [
      "26 weeks paid leave for the first two children, 12 weeks thereafter",
      "12 weeks for commissioning and adopting mothers",
      "Nursing breaks and crèche facility where 50 or more are employed",
      "No dismissal or unfavourable transfer because of pregnancy",
    ],
    firstSteps: [
      "Give written notice of the expected leave dates.",
      "If refused, complain to the labour inspector for that establishment.",
      "Escalate through the state labour department for recovery of wages.",
    ],
    authority: "India Code (Legislative Department)",
    query: "maternity benefit act 26 weeks leave crèche dismissal notice employer duty",
  },
  {
    id: "equal-pay",
    area: "Workplace",
    title: "Equal pay and hiring discrimination",
    law: "Code on Wages, 2019 (equal remuneration provisions)",
    summary:
      "Equal wages for the same or similar work, and no discrimination in recruitment on the ground of sex.",
    entitlements: [
      "Same wage rate as men for work of the same nature",
      "No reduction of anyone's wage to achieve parity",
      "No sex-based discrimination in recruitment or conditions of service",
    ],
    firstSteps: [
      "Collect pay slips and the job description for comparison.",
      "Raise a written grievance with the employer.",
      "Complain to the labour authority for that establishment.",
    ],
    authority: "India Code (Legislative Department)",
    query: "code on wages equal remuneration same work discrimination recruitment women",
  },
  {
    id: "property",
    area: "Family & property",
    title: "Property and inheritance",
    law: "Hindu Succession Act, 1956 (amended 2005) and personal laws",
    summary:
      "Daughters are coparceners by birth with rights equal to sons in ancestral property, married or not.",
    entitlements: [
      "Equal share in ancestral and self-acquired property of the father",
      "Right to demand partition of a joint family property",
      "A widow's share in her husband's estate as a Class I heir",
    ],
    firstSteps: [
      "Obtain the property records, mutation entries and the family tree.",
      "Send a legal notice seeking partition or share.",
      "File a partition suit with legal aid if it is denied.",
    ],
    authority: "India Code (Legislative Department)",
    query: "hindu succession act daughter coparcener equal share ancestral property partition 2005",
  },
  {
    id: "maintenance-divorce",
    area: "Family & property",
    title: "Maintenance, custody and divorce",
    law: "Section 125 CrPC / BNSS, personal laws, DV Act relief",
    summary:
      "A wife, and children, can claim maintenance regardless of religion. Interim maintenance can be ordered while the case runs.",
    entitlements: [
      "Monthly maintenance for herself and minor children",
      "Interim maintenance and litigation expenses during the case",
      "Custody with the welfare of the child as the deciding test",
      "Free mediation and Lok Adalat settlement without court fees",
    ],
    firstSteps: [
      "List household income, expenses and the standard of living enjoyed.",
      "File a maintenance application before the Magistrate or family court.",
      "Consider Lok Adalat for a faster, enforceable settlement.",
    ],
    authority: "National Legal Services Authority",
    query: "maintenance wife children interim maintenance lok adalat family court custody women",
  },
  {
    id: "child-marriage",
    area: "Family & property",
    title: "Child and forced marriage",
    law: "Prohibition of Child Marriage Act, 2006",
    summary:
      "A marriage below the legal age is voidable at her option, and everyone who arranged or performed it is liable.",
    entitlements: [
      "Petition to annul the marriage up to two years after attaining majority",
      "Maintenance and residence until she remarries",
      "Injunction to stop a marriage being solemnised",
    ],
    firstSteps: [
      "Call 1098 (Childline) or 112 before the date of the marriage.",
      "Inform the Child Marriage Prohibition Officer of the district.",
      "Ask the court for a prohibitory injunction.",
    ],
    authority: "India Code (Legislative Department)",
    query: "prohibition of child marriage act voidable annulment injunction prohibition officer",
  },
  {
    id: "cyber-abuse",
    area: "Digital",
    title: "Cyber stalking, morphed images and sextortion",
    law: "Bharatiya Nyaya Sanhita and Information Technology Act, 2000",
    summary:
      "Online abuse is a cognisable offence. Content can be taken down and reported anonymously.",
    entitlements: [
      "Anonymous complaint on the National Cyber Crime Reporting Portal",
      "Takedown of obscene or morphed content by the intermediary",
      "Identity protection during investigation and trial",
    ],
    firstSteps: [
      "Screenshot everything with URLs, handles and timestamps — do not delete chats.",
      "Report on cybercrime.gov.in and note the acknowledgement number.",
      "Call 1930 immediately for financial fraud or extortion.",
    ],
    authority: "Ministry of Home Affairs",
    query: "cyber crime reporting portal women obscene content stalking sextortion takedown procedure",
  },
  {
    id: "legal-aid",
    area: "Access to justice",
    title: "Free legal aid and a free lawyer",
    law: "Legal Services Authorities Act, 1987",
    summary:
      "Every woman in India is entitled to free legal services, irrespective of income — including a lawyer, court fees and drafting.",
    entitlements: [
      "Free lawyer at every level, from the taluka court to the Supreme Court",
      "Free legal advice via Tele-Law at a common service centre",
      "Free drafting of applications, notices and appeals",
      "Lok Adalat settlement with a refund of court fees",
    ],
    firstSteps: [
      "Call 15100, the national legal services helpline.",
      "Apply at the District Legal Services Authority in the court complex.",
      "Ask for a woman panel lawyer if she would prefer one.",
    ],
    authority: "National Legal Services Authority",
    query: "NALSA free legal aid eligibility women apply district legal services authority 15100",
  },
  {
    id: "one-stop-centre",
    area: "Access to justice",
    title: "One Stop Centre and shelter support",
    law: "Mission Shakti — Sakhi One Stop Centres",
    summary:
      "One roof for police help, medical aid, psychosocial counselling, legal aid and up to five days of shelter.",
    entitlements: [
      "Temporary shelter and emergency response in every district",
      "Police facilitation and medical assistance",
      "Counselling and legal aid coordination at no cost",
    ],
    firstSteps: [
      "Call 181 to be routed to the nearest centre.",
      "Walk in — no complaint or referral is required.",
      "Ask for a case worker to accompany her to the police station.",
    ],
    authority: "Ministry of Women and Child Development",
    query: "one stop centre sakhi mission shakti shelter services 181 district",
  },
  {
    id: "court-case-status",
    area: "Access to justice",
    title: "Tracking a case that is already filed",
    law: "eCourts services",
    summary:
      "Hearing dates, orders and case status are public and searchable with the CNR number or party name.",
    entitlements: [
      "Free access to case status, orders and judgments",
      "SMS and email alerts for the next hearing date",
      "Certified copies through the court's copying section",
    ],
    firstSteps: [
      "Get the CNR number from the filing counter or her lawyer.",
      "Search on the eCourts services portal.",
      "Register for hearing-date alerts.",
    ],
    authority: "Department of Justice",
    query: "ecourts case status CNR number hearing date orders judgment search",
  },
];

export const legalAreas = Array.from(new Set(legalTopics.map((topic) => topic.area)));
