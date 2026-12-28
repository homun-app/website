// The memory of the app tour: one person's life and work, in English, big
// enough that finding the right note means something. Synthetic: every person,
// company and date is made up. Claudio is the user; the rest are the people,
// places and projects his assistants have learned about.
//
// A note is [title, body, options]. [[Name]] links an entity, which the graph
// draws. Options: type (fact by default), tags, from (valid from), source
// (who wrote it; "user" by default), was (the title of the note this one
// supersedes: the old one stays in the history, closed).

const work = [
	["Claudio's role", "[[Claudio]] is head of product at [[Lumen]], a software company of 40 people.", { type: "person", tags: ["people", "lumen"] }],
	["Lumen", "[[Lumen]] makes [[Orion]], a sync engine for field teams. Offices in [[Milan]] and [[Lisbon]].", { type: "project", tags: ["lumen"] }],
	["Orion", "[[Orion]] keeps tablets of field teams in sync when they are offline. Built in Rust, on [[Postgres]].", { type: "project", tags: ["orion"] }],
	["Orion public launch", "[[Orion]] goes public on 20 January 2027, after the beta with [[Acme Corp]] and [[Brightline Health]].", { type: "event", tags: ["orion", "launch"], from: "2026-11-30", was: "Orion launch, first plan" }],
	["Orion launch, first plan", "[[Orion]] goes public in November 2026.", { type: "event", tags: ["orion", "launch"], from: "2026-06-10" }],
	["Orion beta customers", "The [[Orion]] beta runs with [[Acme Corp]] (logistics) and [[Brightline Health]] (home care).", { tags: ["orion", "customers"] }],
	["Database choice", "[[Orion]] stores data in [[Postgres]] 17. [[MongoDB]] was tried in spring and dropped: the sync log needs transactions.", { tags: ["orion", "decision"], from: "2026-04-14" }],
	["Deploy freeze", "No deploys of [[Orion]] on Fridays or the day before a holiday. Agreed at the retro of 3 March.", { tags: ["orion", "process"], from: "2026-03-03" }],
	["Repo tooling", "The [[Orion]] repo uses pnpm, never npm, and Node 24 for the dashboard.", { tags: ["orion", "tooling"] }],
	["Release cadence", "[[Orion]] ships every second Tuesday; hotfixes any weekday but Friday.", { tags: ["orion", "process"] }],
	["Orion pricing", "[[Orion]] costs 12 euros per device per month; 9 euros above 500 devices.", { tags: ["orion", "pricing"], from: "2026-10-01", was: "Orion pricing, draft" }],
	["Orion pricing, draft", "[[Orion]] costs 15 euros per device per month, flat.", { tags: ["orion", "pricing"], from: "2026-07-01" }],
	["On-call rota", "On-call for [[Orion]] rotates weekly: [[Marco]], [[Ana]], [[Ken]]. Handover on Monday at 10.", { tags: ["orion", "process"] }],
	["Status page", "The [[Orion]] status page is status.orion.example; incidents go to the #orion-ops channel.", { tags: ["orion", "process"] }],
	["Gaia's role", "[[Gaia]] is engineering manager of [[Orion]] at [[Lumen]]. She leads 9 engineers.", { type: "person", tags: ["people", "lumen"] }],
	["Gaia's office", "[[Gaia]] works from the [[Milan]] office, Tuesday to Thursday.", { tags: ["people"], from: "2026-09-01", was: "Gaia's office, before" }],
	["Gaia's office, before", "[[Gaia]] works from the [[Lisbon]] office.", { tags: ["people"], from: "2025-02-01" }],
	["Marco", "[[Marco]] is the backend lead of [[Orion]]. He wrote the sync protocol.", { type: "person", tags: ["people", "lumen"] }],
	["Marco's allergy", "[[Marco]] is allergic to peanuts and tree nuts: team dinners need a menu without them.", { tags: ["people", "health"] }],
	["Priya", "[[Priya]] designs the [[Orion]] dashboard and the tablet app.", { type: "person", tags: ["people", "lumen"] }],
	["Priya is vegetarian", "[[Priya]] is vegetarian, no fish either.", { type: "preference", tags: ["people", "food"] }],
	["Tom", "[[Tom]] runs sales at [[Lumen]]; he owns the [[Acme Corp]] and [[Brightline Health]] accounts.", { type: "person", tags: ["people", "lumen"] }],
	["Lena", "[[Lena]] is the CFO of [[Lumen]]. Budgets are due to her by the 5th of each month.", { type: "person", tags: ["people", "lumen"] }],
	["Ana", "[[Ana]] is a backend engineer on [[Orion]], based in [[Lisbon]].", { type: "person", tags: ["people", "lumen"] }],
	["Ken", "[[Ken]] runs infrastructure for [[Orion]]: the [[Postgres]] clusters and the deploys.", { type: "person", tags: ["people", "lumen"] }],
	["Hiring", "[[Lumen]] is hiring two mobile engineers for [[Orion]]; [[Gaia]] does the final interview.", { tags: ["lumen", "hiring"], from: "2026-10-15" }],
	["Interview loop", "The [[Lumen]] interview loop: a call with [[Gaia]], a paired session with [[Marco]], a talk with [[Claudio]].", { tags: ["lumen", "hiring"] }],
	["Acme Corp", "[[Acme Corp]] is a logistics company in [[Turin]] with 1,200 drivers. Contact: [[Paolo]], head of operations.", { type: "project", tags: ["customers"] }],
	["Acme contracts", "[[Acme Corp]] signs annual contracts only, renewed in March.", { tags: ["customers", "contracts"], from: "2026-01-01" }],
	["Brightline Health", "[[Brightline Health]] runs home care in [[Lisbon]]; 300 nurses use [[Orion]] tablets.", { type: "project", tags: ["customers"] }],
	["Brightline renewal", "[[Brightline Health]] renews on 1 April 2027; [[Tom]] starts the talks in February.", { type: "event", tags: ["customers", "contracts"] }],
	["Paolo", "[[Paolo]] is head of operations at [[Acme Corp]]. Prefers calls before 9 am.", { type: "person", tags: ["customers", "people"] }],
	["Board meeting", "The [[Lumen]] board meets on the first Thursday of the quarter, in [[Milan]].", { type: "event", tags: ["lumen"] }],
	["Q1 goals", "Q1 2027 for [[Orion]]: the launch, 2,000 paying devices, offline maps.", { tags: ["orion", "goals"], from: "2027-01-01" }],
	["Offline maps", "Offline maps for [[Orion]] are planned for March; [[Priya]] has the first designs.", { tags: ["orion", "roadmap"] }],
	["Security review", "[[Orion]] passed the security review of [[Brightline Health]] on 12 November.", { type: "event", tags: ["orion", "security"], from: "2026-11-12" }],
	["SOC 2", "[[Lumen]] started the SOC 2 audit for [[Orion]] in October; the report is due in April.", { tags: ["lumen", "security"], from: "2026-10-01" }],
	["Weekly sync", "The [[Orion]] weekly sync is on Monday at 11, room Volta in [[Milan]].", { type: "event", tags: ["orion", "process"] }],
	["Team offsite", "The [[Lumen]] offsite is in [[Lisbon]] from 4 to 6 February 2027.", { type: "event", tags: ["lumen", "travel"] }],
	["Customer feedback", "Field teams of [[Acme Corp]] ask for a bigger sync button and a dark mode.", { tags: ["orion", "feedback"], source: "mcp:claude-code" }],
	["Sync bug", "Sync stalled for tablets with more than 50,000 changes; [[Marco]] fixed it in release 3.4.", { tags: ["orion", "incident"], from: "2026-11-20" }],
	["Incident of 2 December", "On 2 December [[Orion]] was down 40 minutes: a [[Postgres]] failover. [[Ken]] wrote the postmortem.", { type: "event", tags: ["orion", "incident"], from: "2026-12-02" }],
	["Competitor", "[[FieldLink]] is the main competitor of [[Orion]]; cheaper, no offline conflict handling.", { tags: ["orion", "market"] }],
	["Analyst call", "An analyst from [[Gartner]] asked for an [[Orion]] briefing in January.", { type: "event", tags: ["orion", "market"], source: "mcp:chatgpt" }],
	["Docs site", "The [[Orion]] docs are written in Markdown and published with every release.", { tags: ["orion", "docs"] }],
	["API rate limit", "The [[Orion]] public API allows 600 requests per minute per key.", { tags: ["orion", "api"], source: "mcp:cursor" }],
	["Mobile stack", "The [[Orion]] tablet app is written in Kotlin and Swift; shared sync core in Rust.", { tags: ["orion", "tooling"] }],
	["Design system", "[[Priya]] keeps the design system in Figma; tokens are exported to the dashboard repo.", { tags: ["orion", "design"] }],
	["Budget 2027", "The 2027 budget of [[Orion]] is 2.4 million euros; [[Lena]] approved it on 28 November.", { tags: ["lumen", "finance"], from: "2026-11-28" }],
];

const home = [
	["Claudio's home", "[[Claudio]] lives in [[Milan]], in the Isola district, since September 2026.", { type: "place", tags: ["home"], from: "2026-09-01", was: "Claudio's home, before" }],
	["Claudio's home, before", "[[Claudio]] lives in [[Turin]], near the Valentino park.", { type: "place", tags: ["home"], from: "2021-05-01" }],
	["Sofia", "[[Sofia]] is Claudio's partner. She is an architect at a studio in [[Milan]].", { type: "person", tags: ["family"] }],
	["Sofia's birthday", "[[Sofia]] was born on 14 May.", { type: "event", tags: ["family", "birthday"] }],
	["Elena", "[[Elena]] is Claudio's sister; she lives in [[Turin]] with her son [[Luca]].", { type: "person", tags: ["family"] }],
	["Luca's birthday", "[[Luca]], Claudio's nephew, turns 8 on 3 January 2027. He likes Lego trains.", { type: "event", tags: ["family", "birthday"] }],
	["Parents", "Claudio's parents live in [[Turin]]; Sunday lunch at theirs once a month.", { tags: ["family"] }],
	["Moving day", "The move from [[Turin]] to [[Milan]] was on 30 August 2026.", { type: "event", tags: ["home"], from: "2026-08-30" }],
	["Flat lease", "The [[Milan]] flat lease runs until August 2030; the landlord is Mrs Ferri.", { tags: ["home"] }],
	["Car", "Claudio drives a grey 2019 Volkswagen Golf; it is parked in the courtyard.", { tags: ["home", "car"] }],
	["Car insurance", "The car insurance renews on 15 February; last year it was 640 euros.", { tags: ["home", "car", "deadline"] }],
	["Car service", "The Golf is due for service at 60,000 km or in March, whichever comes first.", { tags: ["home", "car"] }],
	["Doctor", "Claudio's GP in [[Milan]] is Dr Rinaldi, Via Borsieri; appointments on the app.", { type: "person", tags: ["health"] }],
	["Dentist", "Dental check-up booked for 9 January at 8:30.", { type: "event", tags: ["health"], from: "2026-12-01" }],
	["Blood test", "Yearly blood test in February: fasting, before 9.", { tags: ["health"] }],
	["Gym", "Claudio swims at the Cozzi pool on Tuesdays and Thursdays at 7.", { tags: ["health", "sport"], from: "2026-09-15" }],
	["Running", "Claudio runs three times a week, 8 to 12 km, along the canals.", { tags: ["health", "sport"] }],
	["Half marathon", "Claudio runs the [[Turin]] half marathon on 22 March 2027; goal: under 1h45.", { type: "event", tags: ["sport"] }],
	["Plants", "The balcony plants need water every two days in summer, once a week in winter.", { tags: ["home"] }],
	["Wi-Fi", "Home internet is fibre with Iliad; the router is in the hallway cupboard.", { tags: ["home"] }],
	["Recycling", "In [[Milan]] paper goes out on Monday night, glass on Wednesday night.", { tags: ["home"] }],
	["Cleaner", "Marta cleans on Friday mornings; she has a key.", { tags: ["home"] }],
	["Bike", "Claudio's bike is in the cellar; the lock code is written in the password manager.", { tags: ["home"] }],
	["Neighbour", "The neighbour on the third floor, Giorgio, keeps a spare key.", { tags: ["home"] }],
];

const taste = [
	["Coffee", "Claudio drinks espresso, no sugar; never coffee after 4 pm.", { type: "preference", tags: ["food"] }],
	["Gaia's tea", "[[Gaia]] drinks green tea in the morning and, since December, matcha.", { type: "preference", tags: ["people", "food"], from: "2026-12-01", was: "Gaia's tea, before" }],
	["Gaia's tea, before", "[[Gaia]] drinks green tea in the morning.", { type: "preference", tags: ["people", "food"], from: "2025-01-01" }],
	["Sofia's food", "[[Sofia]] does not eat coriander; she loves Japanese food.", { type: "preference", tags: ["family", "food"] }],
	["Favourite restaurant", "The favourite restaurant in [[Milan]] is Trattoria Arlati; book the table in the garden.", { type: "place", tags: ["food", "places"] }],
	["Team dinner place", "For team dinners in [[Milan]]: Osteria del Treno, it has a nut-free menu.", { type: "place", tags: ["food", "lumen"] }],
	["Risotto", "Claudio's risotto: carnaroli rice, saffron from the market, 18 minutes, butter at the end.", { tags: ["food", "recipes"] }],
	["Wine", "Claudio prefers red wines from Piedmont: Barbera and Nebbiolo.", { type: "preference", tags: ["food"] }],
	["Breakfast", "Weekday breakfast: yoghurt, oats and fruit.", { type: "preference", tags: ["food"] }],
	["Music", "Claudio listens to jazz when he writes; Bill Evans and Chet Baker most of all.", { type: "preference", tags: ["leisure"] }],
	["Reading now", "Claudio is reading 'The Overstory'; next on the list is 'Piranesi'.", { tags: ["leisure", "books"] }],
	["Book club", "The book club meets the last Wednesday of the month at Sofia's studio.", { type: "event", tags: ["leisure", "books"] }],
	["Podcasts", "On runs Claudio listens to 'Acquired' and 'Lex Fridman'.", { type: "preference", tags: ["leisure"] }],
	["Cinema", "Sofia and Claudio go to the Anteo cinema on Sunday evenings.", { tags: ["leisure"] }],
	["Photography", "Claudio shoots on a Fujifilm X100V; photos are backed up every Sunday.", { tags: ["leisure"] }],
	["Board games", "Friday board games with [[Elena]] and friends: Wingspan and Azul.", { tags: ["leisure", "family"] }],
	["Meeting slots", "Claudio keeps mornings free for focus work: no meetings before 11.", { type: "preference", tags: ["work"] }],
	["Writing style", "Claudio wants short emails: three lines, the ask in the first one.", { type: "preference", tags: ["work"] }],
	["Notes app", "Claudio writes meeting notes in Markdown, one file per meeting.", { type: "preference", tags: ["work"] }],
	["Laptop", "Claudio's work laptop is a 14-inch MacBook Pro, M4, from November 2025.", { tags: ["work"] }],
];

const travel = [
	["Lisbon trip", "[[Claudio]] and [[Sofia]] spent Easter 2026 in [[Lisbon]]; they stayed in Alfama.", { type: "event", tags: ["travel"], from: "2026-04-03" }],
	["Tokyo conference", "Claudio speaks at the Field Tech conference in [[Tokyo]] on 18 March 2027 about offline sync.", { type: "event", tags: ["travel", "orion"] }],
	["Tokyo hotel", "Hotel in [[Tokyo]]: Shibuya, 16 to 21 March; the booking is in the travel folder.", { tags: ["travel"] }],
	["Passport", "Claudio's passport expires in June 2029.", { tags: ["travel", "deadline"] }],
	["Frequent flyer", "Claudio flies ITA Airways when he can; the Volare card number is in the password manager.", { type: "preference", tags: ["travel"] }],
	["Aisle seat", "Claudio prefers an aisle seat, front of the plane.", { type: "preference", tags: ["travel"] }],
	["Summer holiday", "Summer 2027: two weeks in Sicily with [[Sofia]], Siracusa and the Egadi islands.", { type: "event", tags: ["travel"] }],
	["Ski weekend", "Ski weekend in Cervinia with [[Elena]] and [[Luca]], 23 to 25 January 2027.", { type: "event", tags: ["travel", "family"] }],
	["Train to Turin", "To [[Turin]] Claudio takes the Frecciarossa from Milano Centrale; 50 minutes.", { type: "preference", tags: ["travel"] }],
	["Lisbon office address", "The [[Lumen]] office in [[Lisbon]] is in Rua da Prata 80.", { type: "place", tags: ["lumen", "places"] }],
	["Milan office address", "The [[Lumen]] office in [[Milan]] is in Via Tortona 31, third floor.", { type: "place", tags: ["lumen", "places"] }],
	["Milan", "[[Milan]] hosts the main office of [[Lumen]].", { type: "place", tags: ["places"] }],
	["Turin", "[[Turin]] is Claudio's home town; his family lives there.", { type: "place", tags: ["places"] }],
	["Lisbon", "[[Lisbon]] hosts the second office of [[Lumen]] and [[Brightline Health]].", { type: "place", tags: ["places"] }],
	["Tokyo", "[[Tokyo]] is where the Field Tech conference takes place.", { type: "place", tags: ["places"] }],
];

const things = [
	["Gift idea for Sofia", "[[Sofia]] wants the new edition of 'A Pattern Language' and a print by Luigi Ghirri.", { tags: ["family", "gifts"], source: "mcp:claude-code" }],
	["Gift for Luca", "For [[Luca]]: the Lego city train, set 60337.", { tags: ["family", "gifts"] }],
	["Christmas plans", "Christmas Eve at Claudio's parents in [[Turin]]; Christmas Day in [[Milan]] with Sofia's family.", { type: "event", tags: ["family"], from: "2026-12-01" }],
	["Taxes", "The tax return goes to the accountant, Studio Galli, by the end of May.", { tags: ["deadline", "finance"] }],
	["Accountant", "Studio Galli handles Claudio's taxes; contact is Dr Galli, galli@studio.example.", { type: "person", tags: ["finance"] }],
	["Pension fund", "Claudio pays into the Lumen pension fund, 6 percent of salary.", { tags: ["finance"] }],
	["Bank", "Day-to-day banking with Fineco; savings in a separate account.", { tags: ["finance"] }],
	["Electricity", "The electricity contract with Enel ends in April 2027: compare offers in March.", { tags: ["home", "deadline"] }],
	["Phone plan", "Phone plan: Iliad, 9.99 euros a month, renews on the 3rd.", { tags: ["home"] }],
	["Streaming", "Streaming: Netflix shared with Elena; MUBI for Sofia.", { tags: ["leisure"] }],
	["Language class", "Claudio takes Portuguese lessons on Wednesdays at 19 with Joana, online.", { tags: ["learning"], from: "2026-10-01" }],
	["Course", "Claudio is following a course on pricing strategy, module 4 of 6.", { tags: ["learning", "work"] }],
	["Mentor", "Claudio meets his mentor, [[Roberta]], once a month for lunch.", { type: "person", tags: ["work", "people"] }],
	["Roberta", "[[Roberta]] was VP product at a payments company; she advises [[Lumen]] on pricing.", { type: "person", tags: ["people"] }],
	["Volunteering", "Claudio volunteers at the food bank of Isola on the first Saturday of the month.", { tags: ["community"] }],
	["Password manager", "Passwords live in 1Password; the family vault is shared with [[Sofia]].", { tags: ["home"] }],
	["Backup", "Photos and documents are backed up to a NAS at home and to the cloud every night.", { tags: ["home"] }],
	["Health insurance", "Health insurance through [[Lumen]]; dental is covered up to 800 euros a year.", { tags: ["health", "lumen"] }],
	["Eyesight", "Claudio wears glasses for the screen; prescription renewed in 2026.", { tags: ["health"] }],
	["Allergy", "Claudio is mildly allergic to cats.", { tags: ["health"] }],
	["Garden plot", "Sofia's parents have a vegetable garden in Brianza; tomatoes in August.", { tags: ["family"] }],
	["Wedding", "[[Elena]]'s friend Chiara gets married on 12 June 2027 in Langhe; Claudio is invited.", { type: "event", tags: ["family", "events"] }],
	["Concert", "Tickets for the Brad Mehldau concert at Blue Note [[Milan]], 7 February.", { type: "event", tags: ["leisure"] }],
	["Marathon training plan", "The training plan for the half marathon: long run on Sunday, intervals on Wednesday.", { tags: ["sport"] }],
	["Shoes", "Running shoes: Asics Novablast, replace every 700 km.", { tags: ["sport"] }],
];

export const MEMORY = [...work, ...home, ...taste, ...travel, ...things];

// Documents, in the cell `docs`: a search finds them with the notes and cites the passage.
export const DOCUMENTS = [
	["Acme Corp service agreement.md", `# Acme Corp service agreement

## Term and renewal

The agreement runs for twelve months from 1 March 2026 and renews each year unless one party gives notice.

## Cancellation

Either party may end the agreement with 60 days' written notice before the renewal date. Fees already paid are not refunded.

## Support

Lumen answers critical incidents within one hour, every day of the week.`],
	["Orion launch checklist.md", `# Orion launch checklist

## Before the launch

Freeze the sync protocol, publish the status page and rehearse the rollback with the on-call team.

## On the day

Marco watches the sync log, Priya answers design questions and Tom calls the first customers.`],
	["Team dinner venues.md", `# Team dinner venues

## Trattoria Navigli

A private room for 14 people. The kitchen prepares a menu without nuts on request, with two days' notice.

## Osteria Isola

Tables outside until October. Vegetarian dishes every day.`],
];

// What the assistants propose: it waits for Claudio in To decide.
export const PROPOSALS = [
	{ actor: "claude-code", args: { title: "Orion beta feedback", text: "Brightline nurses want the sync status visible on every screen, not only on the home tab.", tags: ["orion", "feedback"], confidence: "stated", reason: "Read in the meeting notes of 9 December." } },
	{ actor: "cursor", args: { title: "API rate limit", text: "The Orion public API allows 1,200 requests per minute per key since release 3.5.", tags: ["orion", "api"], confidence: "stated", reason: "Changed in the release notes of 3.5.", supersedesTitle: "API rate limit" } },
	{ actor: "codex", args: { title: "Sofia's birthday dinner", text: "For Sofia's birthday, book the Japanese restaurant Iyo in Milan.", tags: ["family", "food"], confidence: "inferred", reason: "She loves Japanese food." } },
	{ actor: "claude-code", args: { title: "Acme contracts", text: "Acme Corp now signs quarterly contracts, from the March renewal.", tags: ["customers", "contracts"], confidence: "stated", reason: "Tom said so in the sales call.", supersedesTitle: "Acme contracts" } },
];

// The assistants Claudio connected, by the name `engramma connect` gives them.
export const TOOLS = ["claude-code", "claude-desktop", "codex", "cursor"];
