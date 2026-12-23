export const site = {
  name: "Zaram Digital Solutions",
  short: "Zaram",
  handle: "zaddywebbuilds",
  github: "https://github.com/zaddywebbuilds",
  email: "debrabyancey500@gmail.com",
  /** Set to a real number to turn on the WhatsApp link. */
  whatsapp: "",
  location: "Nigeria, working with clients in the US, Canada and Europe",
  url: "https://zaddywebbuilds.github.io/zaram-portfolio",
  tagline:
    "A one-person product studio. Sites, software, bots and dashboards, built and shipped.",
  description:
    "Zaram Digital Solutions builds and ships websites, desktop software, Telegram bots, Chrome extensions and dashboards. 66 public repositories across Nigeria, the United States and Canada.",
};

export const hero = {
  kicker: "Zaram Digital Solutions",
  headline: ["66 repositories.", "3 continents.", "All of it shipped."],
  sub: "I am a one-person studio. I take a business from nothing to a live, fast product it owns outright: marketing sites, web apps, licensed desktop software, Telegram bots, Chrome extensions and the dashboards behind them. Landing pages in days. Full sites in a week or two. Software scoped per project.",
  primary: { label: "Start a project", href: "#contact" },
  secondary: { label: "See the builds", href: "#builds" },
};

export const heroStats = [
  { value: 66, label: "Public repositories", suffix: "" },
  { value: 6, label: "Countries served", suffix: "" },
  { value: 6, label: "Build categories", suffix: "" },
  { value: 7, label: "Typical site, days", suffix: "" },
];

export const sections = [
  { id: "builds", num: "01", title: "Builds" },
  { id: "capability", num: "02", title: "Capability" },
  { id: "process", num: "03", title: "How it works" },
  { id: "proof", num: "04", title: "Proof" },
  { id: "contact", num: "05", title: "Start a project" },
] as const;

/** Rows are what gets delivered. Columns are what it is built with. */
export const matrix = {
  columns: [
    "Next.js",
    "Astro",
    "TypeScript",
    "Tailwind",
    "Python",
    "FastAPI",
    "PyQt6",
    "Flask",
    "PostgreSQL",
    "Chrome MV3",
    "Telegram API",
    "VPS / systemd",
    "GitHub Pages",
    "AI models",
  ],
  rows: [
    {
      name: "Marketing site",
      note: "Static, owned, fast on mobile data",
      on: [
        "Next.js",
        "Astro",
        "TypeScript",
        "Tailwind",
        "GitHub Pages",
        "AI models",
      ],
    },
    {
      name: "Web app",
      note: "Dashboards, portals, internal tools",
      on: [
        "Next.js",
        "TypeScript",
        "Tailwind",
        "Python",
        "FastAPI",
        "PostgreSQL",
      ],
    },
    {
      name: "Desktop software",
      note: "Licensed Windows builds, sold per client",
      on: ["Python", "PyQt6", "Flask", "PostgreSQL"],
    },
    {
      name: "Telegram bot",
      note: "Paid tiers, long-running, self-healing",
      on: [
        "Python",
        "PostgreSQL",
        "Telegram API",
        "VPS / systemd",
        "AI models",
      ],
    },
    {
      name: "Browser extension",
      note: "MV3 side panels that drive real sessions",
      on: ["TypeScript", "Chrome MV3"],
    },
    {
      name: "Automation & AI",
      note: "Scoring, publishing, enrichment pipelines",
      on: [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "VPS / systemd",
        "AI models",
      ],
    },
  ],
};

export const process = [
  {
    num: "01",
    title: "Brief",
    time: "Same day",
    body: "You tell me what the business does and what the site or the software has to make happen. I come back with scope, price and a delivery date. No discovery phase, no retainer talk.",
  },
  {
    num: "02",
    title: "Build",
    time: "Days, not months",
    body: "I build it. A landing page lands in a few days, a full multi-page site in a week or two, software scoped per project. You see the real thing in a browser, not a Figma file.",
  },
  {
    num: "03",
    title: "Review",
    time: "One round, properly",
    body: "You go through it on your own phone and send everything at once. I fix it. Copy, photos, prices, structure, whatever is wrong gets changed before it goes live.",
  },
  {
    num: "04",
    title: "Ship and hand over",
    time: "You own it",
    body: "It goes live on your domain, in your repository, under your account. No platform rent, no login you have to ask me for. If you ever stop working with me, the whole thing stays yours.",
  },
];

export const faqs = [
  {
    q: "What does it cost?",
    a: "It depends on scope, and I quote a fixed price before I start. A single landing page is the cheapest thing I do. A full multi-page site with a gallery and forms is more. Software and bots are scoped per project because they carry running costs.",
  },
  {
    q: "Who owns the site?",
    a: "You do. The domain, the repository and the hosting account are in your name. I build on static hosting wherever it fits, so there is usually nothing to pay monthly beyond the domain.",
  },
  {
    q: "Can you update it later?",
    a: "Yes, and where it makes sense I build the client an admin path so small changes do not need me at all. ByJooy Fashion updates her own product photos that way.",
  },
  {
    q: "Do you work with clients outside Nigeria?",
    a: "Most of the client work on this page is for businesses in the United States and Canada, plus Portugal, France and Asia. Time zones have not been a problem so far.",
  },
];

export const contact = {
  title: "Tell me what you need",
  body: "Send the brief and I will reply with scope, a fixed price and a date. If it is not something I should build, I will tell you that instead.",
  whatHappens: [
    "You send the form. It reaches me directly, no agency inbox.",
    "I reply within one working day with scope, price and a delivery date.",
    "If it fits, I start. If it does not, I say so and point you somewhere better.",
  ],
  needs: [
    "Website",
    "Web app or dashboard",
    "Desktop software",
    "Telegram bot or automation",
    "Chrome extension",
    "Not sure yet",
  ],
  budgets: [
    "Under $500",
    "$500 to $1,500",
    "$1,500 to $5,000",
    "$5,000 and up",
    "Tell me what it should cost",
  ],
  timelines: ["This week", "This month", "This quarter", "No fixed date"],
};
