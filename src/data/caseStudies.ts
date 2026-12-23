export type Decision = { title: string; body: string };

export type CaseStudy = {
  slug: string;
  /** Short label above the title. */
  kind: string;
  title: string;
  /** One sentence that stands alone in search results. */
  summary: string;
  situation: string;
  constraint: string;
  built: string[];
  decisions: Decision[];
  now: string[];
  /** What it saved the client, stated only where it is known. */
  timeCost: string;
  stack: string[];
  shots: { src?: string; caption: string }[];
};

export const caseStudies: Record<string, CaseStudy> = {
  "chinedu-paul-sms": {
    slug: "chinedu-paul-sms",
    kind: "Desktop software, sold per client",
    title: "A bulk SMS business in a single Windows file",
    summary:
      "A licensed desktop app that lets Nigerian business owners send bulk SMS to their whole customer list, built once and resold to multiple clients from one source tree.",
    situation:
      "A Nigerian business owner was paying per message through a web dashboard he did not control, in a browser that logged him out, on an internet connection that dropped halfway through a send. He wanted something that lived on his machine, opened like any other program, and did one job without asking him to learn anything.",
    constraint:
      "Three constraints shaped the whole build. It had to run offline-first on ordinary Windows machines with no Python installed. It had to be sellable more than once without giving away the source. And it had to route through a gateway that actually delivers in Nigeria, which is a narrower problem than it sounds.",
    built: [
      "A PyQt6 desktop interface: import a contact list, compose, preview the cost, send, and watch delivery come back row by row.",
      "A local Flask service behind the interface, so the sending logic is the same code whether it is driven by the desktop app or, later, by a web front end.",
      "Termii as the single SMS gateway, on the generic route rather than the DND route, because the DND route in Nigeria is transactional only and marketing traffic silently dies on it.",
      "Machine-locked licensing: each build is tied to the machine it is activated on, so a copied EXE does not become a second free seat.",
      "One source tree with a per-client overlay file. A build script reads the overlay, produces that client's branded EXE, and zips it ready to send.",
    ],
    decisions: [
      {
        title: "Desktop, not a web app",
        body: "A web app would have been faster to build and worse to use. The client wanted a thing he owns on a machine he controls, that does not log him out and does not stop working because a subscription lapsed. Desktop also made the licensing model possible.",
      },
      {
        title: "PyQt6 with a Flask core",
        body: "Splitting the interface from the sending logic meant the hard part, contact parsing, batching, retry and delivery reporting, is testable on its own and portable. The desktop shell is a client of it, not the whole program.",
      },
      {
        title: "Generic route, deliberately",
        body: "Termii's DND route only carries transactional messages. Marketing sends on that route look successful and never arrive. Choosing the generic channel is the difference between a product and a complaint, and it is the kind of thing you only learn by sending real traffic.",
      },
      {
        title: "The keygen never ships",
        body: "The licence generator lives on my machine and is never bundled into the EXE, not even obfuscated. If it shipped, the product would have a one-week shelf life.",
      },
      {
        title: "One tree, many clients",
        body: "Each buyer gets their own branding and their own licence, but there is a single codebase. A fix written once lands in every client's next build. This is the only reason selling the same software repeatedly is worth doing.",
      },
    ],
    now: [
      "In use by more than one paying client, each on their own licensed build.",
      "New clients are onboarded by adding one overlay file and running the build script.",
      "Fixes and features ship to every client from the same source.",
    ],
    timeCost:
      "The client stopped paying for a dashboard he did not control and now sends from his own machine. Each new client build takes minutes rather than a new project.",
    stack: [
      "Python",
      "PyQt6",
      "Flask",
      "Termii API",
      "SQLite",
      "PyInstaller",
      "Machine-locked licensing",
    ],
    shots: [
      { caption: "The send screen: list, message, cost preview, delivery log." },
      { caption: "Per-client build output, zipped and ready to hand over." },
    ],
  },

  gigscout: {
    slug: "gigscout",
    kind: "Telegram bot, paid tiers",
    title: "Reading ten good gigs instead of four hundred bad ones",
    summary:
      "A Telegram bot that scrapes freelance listings all day and uses an AI scoring pass to surface only the ones worth opening, sold on paid tiers in naira and dollars.",
    situation:
      "Freelance gig feeds are mostly noise. The volume is high, the quality is low, and the good listings are gone by the time a person has read past the bad ones. The product idea was simple: do the reading, and only forward what passes.",
    constraint:
      "Scraping at volume means rate limits and blocks. Scoring at volume means an AI bill. And a bot people pay for has to stay up without someone watching it, on infrastructure that costs less per month than the subscriptions bring in.",
    built: [
      "A Python scraping layer running on a rotating pool of thirteen Apify tokens, so no single token carries enough traffic to get throttled.",
      "A DeepSeek scoring pass that reads each listing and rates it against what the subscriber actually does, with the cheap model doing the bulk filtering before anything expensive runs.",
      "A Telegram bot as the whole front end. No app, no login, no dashboard to learn.",
      "PostgreSQL for subscribers, seen listings and delivery state, so nobody gets the same gig twice.",
      "Paid tiers in naira and dollars, plus a grant-access script for manual and pre-registered accounts.",
      "systemd units rather than a process manager, so the bot comes back after a reboot without anything else installed.",
    ],
    decisions: [
      {
        title: "Telegram instead of a web app",
        body: "The product is a feed of things to read. Telegram already is that, already has notifications people allow, and already works on a cheap phone. Building a web app would have added a login screen between the user and the only thing they wanted.",
      },
      {
        title: "Thirteen tokens, rotated",
        body: "One token at this volume gets throttled. A pool spreads the load and turns a hard failure into a slower one. The rotation logic is the difference between a bot that runs all day and a bot that dies at noon.",
      },
      {
        title: "systemd, not pm2",
        body: "pm2 is one more thing to install, keep updated and debug at the wrong moment. systemd is already on the box, starts on boot, restarts on crash and writes to the journal. On a single VPS it is the correct answer.",
      },
      {
        title: "Let dotenv read the env file",
        body: "A sharp edge worth writing down: systemd's EnvironmentFile does not strip inline comments, so a commented variable silently becomes part of the value. The fix is to let the application's own dotenv loader read the file and keep systemd out of it.",
      },
      {
        title: "Score before sending, never after",
        body: "Filtering is the product. Sending everything and letting the user filter would make it a worse version of the feeds it replaces.",
      },
    ],
    now: [
      "Live as @FreelancegighubBot, running on its own VPS.",
      "Paid tiers in two currencies, with manual grant-access for partners.",
      "Shares its infrastructure with HackScout AI, a second bot on the same rails.",
    ],
    timeCost:
      "The subscriber reads a short, scored list instead of scrolling several job boards. The bot runs unattended, and a second product was launched on the same box without new hosting cost.",
    stack: [
      "Python",
      "Telegram Bot API",
      "Apify",
      "DeepSeek",
      "PostgreSQL",
      "systemd",
      "VPS",
    ],
    shots: [
      { caption: "A scored gig as it arrives in Telegram." },
      { caption: "Tier and access management from the operator side." },
    ],
  },

  "thank-heaven-4711": {
    slug: "thank-heaven-4711",
    kind: "Client site, United States",
    title: "A Maui condo that keeps publishing while the owner sleeps",
    summary:
      "A six-page oceanfront rental site on one cache-busted design system, carrying a 267 photo gallery and an automated daily publisher that keeps the property indexed.",
    situation:
      "An oceanfront condo in Lahaina, Maui, competing for direct bookings against listing platforms that take a cut of every stay. A direct site only wins that fight if it loads fast, shows the property properly, and keeps giving search engines a reason to come back.",
    constraint:
      "267 photographs is a lot of weight to put on a page that has to load on hotel wifi. The owner is not a developer and should never have to deploy anything. And the whole thing had to stay on static hosting, because a monthly platform bill on a single-property site makes no sense.",
    built: [
      "Six pages sharing one design system, with every stylesheet and script cache-busted so an update is visible immediately instead of after a browser decides to refetch.",
      "A 267 image gallery built to load progressively, so the page is usable long before the last photograph arrives.",
      "An automated daily publisher that writes and posts new content on a schedule, keeping the site active without the owner touching it.",
      "Static hosting throughout. No database, no server to patch, no monthly platform cost.",
      "Structured location and property data, because a rental competes on local search before it competes on anything else.",
    ],
    decisions: [
      {
        title: "One design system across six pages",
        body: "Six pages built separately drift within a month. Sharing one system means a change to a button or a heading lands everywhere at once, which is the only way a small site stays consistent over a year.",
      },
      {
        title: "Cache-busting as a rule, not a fix",
        body: "On a site the owner cannot redeploy herself, a stale stylesheet is invisible to me and obvious to every visitor. Versioning the assets removes the whole class of problem.",
      },
      {
        title: "An auto-publisher, with a hard rule against thin content",
        body: "The publisher refuses to post a slug that already exists or a piece that restates an existing one. An automated writer that appends near-duplicates does more damage to a small site's search position than publishing nothing at all.",
      },
      {
        title: "Static, deliberately",
        body: "There is nothing on this site that needs a server. Static files are faster, cheaper, and cannot go down because a platform changed its pricing.",
      },
    ],
    now: [
      "Six pages live on one system, with the gallery intact.",
      "New content publishes on a daily schedule with no manual step.",
      "Still outstanding: the Google Business Profile shows an old Kihei address and needs correcting at the source, which is a listing fix rather than a site change.",
    ],
    timeCost:
      "The owner posts nothing and the site still publishes daily. Hosting costs nothing beyond the domain.",
    stack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Shared design system",
      "DeepSeek auto-publisher",
      "GitHub Pages",
    ],
    shots: [
      { caption: "The home page, with the property above the fold." },
      { caption: "The gallery, progressive across 267 images." },
    ],
  },
};
