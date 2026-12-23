export type Category =
  | "websites"
  | "software"
  | "bots"
  | "extensions"
  | "crm"
  | "ai";

export const CATEGORY_LABEL: Record<Category, string> = {
  websites: "Websites",
  software: "Software",
  bots: "Bots",
  extensions: "Extensions",
  crm: "CRM & Dashboards",
  ai: "AI",
};

/** Accent hue per category, used by the manifest grid. */
export const CATEGORY_COLOR: Record<Category, string> = {
  websites: "var(--accent)",
  software: "#2BE08B",
  bots: "#56B6FF",
  extensions: "#C792EA",
  crm: "#FFC857",
  ai: "#FF5C7A",
};

export type Project = {
  /** URL slug and React key. */
  slug: string;
  /** Display name. */
  name: string;
  /** GitHub repository name. Omit when the source is private. */
  repo?: string;
  category: Category;
  /** What it did, in one line. Outcome first. */
  line: string;
  stack: string[];
  /** City or region served. */
  place?: string;
  /** Last shipped, as YYYY-MM. */
  shipped: string;
  /** Source is private: no repo link, shown as a closed-source build. */
  private?: boolean;
  /** Promoted to the Builds index as a card. */
  featured?: boolean;
  /** In the curated set of builds shown on the index. */
  showcase?: boolean;
  /** Has a deep case study at /work/[slug]. */
  caseStudy?: boolean;
  /** Screenshot path under /public/shots. Falls back to a drawn tile. */
  shot?: string;
  live?: string;
};

const GH = "https://github.com/zaddywebbuilds";

export const repoUrl = (repo?: string) =>
  repo ? `${GH}/${repo}` : undefined;

export const GITHUB_PROFILE = GH;

/**
 * Every public repository, newest first. 66 of them.
 * Adding a build later is one object in this array.
 */
export const projects: Project[] = [
  // ---------------------------------------------------------------- software
  {
    slug: "chinedu-paul-sms",
    name: "Chinedu Paul SMS",
    private: true,
    category: "software",
    line: "Licensed Windows desktop app that lets Nigerian business owners send bulk SMS to their whole customer list without touching a browser. Sold per client, machine-locked, one source tree behind every build.",
    stack: ["PyQt6", "Flask", "Python", "Termii API", "SQLite", "PyInstaller"],
    place: "Nigeria",
    shipped: "2026-12",
    featured: true,
    caseStudy: true,
  
    showcase: true,
  },
  {
    slug: "gigscout",
    name: "GigScout",
    repo: "freelancegighub",
    category: "bots",
    line: "Telegram bot that pulls freelance gigs all day and AI-scores them so a freelancer reads ten good ones instead of four hundred bad ones. Paid tiers in naira and dollars, running on its own VPS.",
    stack: [
      "Python",
      "Telegram Bot API",
      "Apify",
      "DeepSeek",
      "PostgreSQL",
      "systemd",
    ],
    shipped: "2026-12",
    featured: true,
    caseStudy: true,
  
    showcase: true,
    shot: "/shots/gigscout.webp",
    live: "https://zaddywebbuilds.github.io/freelancegighub/",
  },
  {
    slug: "hackscout-ai",
    name: "HackScout AI",
    private: true,
    category: "bots",
    line: "Second bot on the same rails: finds hackathons, grants and startup programmes, filtered to what the user can actually enter. Own service user, own deployment, shared hosting bill.",
    stack: ["Python", "Telegram Bot API", "DeepSeek", "systemd", "VPS"],
    shipped: "2026-12",
    featured: true,
  },
  {
    slug: "linkedin-inbound",
    name: "LinkedIn Inbound",
    private: true,
    category: "crm",
    line: "Outreach engine with a hosted dashboard. Each connected account gets its own isolated engine process, attached through a companion Chrome extension, so one account stalling never takes the others down.",
    stack: ["Python", "Chrome MV3", "VPS", "Dashboard", "systemd"],
    shipped: "2026-10",
    featured: true,
  },
  {
    slug: "viral-clipper",
    name: "Viral Clipper",
    private: true,
    category: "ai",
    line: "Scores long-form video for the moments worth clipping, so an editor starts from a shortlist instead of a four hour timeline. Local FastAPI app, built to move to hosted subscriptions.",
    stack: ["FastAPI", "Python", "FFmpeg", "Transcription", "Scoring engine"],
    shipped: "2026-11",
    featured: true,
  },
  {
    slug: "flowpilot",
    name: "FlowPilot",
    repo: "FlowPilot",
    category: "software",
    line: "Python automation tooling built to take a repeated manual process off a desk.",
    stack: ["Python"],
    shipped: "2026-10",
  },
  {
    slug: "igdmflow",
    name: "IGDMFlow",
    private: true,
    category: "extensions",
    line: "Chrome side panel that runs cold outreach inside Instagram and Facebook DMs at a human pace, with the operator watching every message go out.",
    stack: ["Chrome MV3", "TypeScript", "Side Panel API"],
    shipped: "2026-10",
    showcase: true,
    featured: true,
  },
  {
    slug: "ugc-director",
    name: "UGC Director",
    private: true,
    category: "extensions",
    line: "Chrome side panel that drives a generation session scene by scene, so a multi-shot video brief gets produced in order instead of one prompt at a time.",
    stack: ["Chrome MV3", "TypeScript", "Side Panel API"],
    shipped: "2026-10",
    showcase: true,
    featured: true,
  },
  {
    slug: "leadpuller",
    name: "LeadPuller",
    repo: "leadpuller",
    category: "crm",
    line: "In-house lead sourcing tool that feeds the studio's own pipeline.",
    stack: ["HTML", "JavaScript"],
    shipped: "2026-07",
  
    showcase: true,
    shot: "/shots/leadpuller.webp",
    live: "https://zaddywebbuilds.github.io/leadpuller/",
  },
  {
    slug: "zaram-healthcheck",
    name: "Zaram HealthCheck",
    repo: "zaramhealthcheck",
    category: "software",
    line: "Site audit tool used before every client handover: speed, metadata, links and mobile layout in one pass.",
    stack: ["HTML", "JavaScript"],
    shipped: "2026-08",
  
    shot: "/shots/zaram-healthcheck.webp",
    live: "https://zaddywebbuilds.github.io/zaramhealthcheck/",
  },
  {
    slug: "clearcents",
    name: "ClearCents",
    repo: "ClearCents-",
    category: "software",
    line: "Personal money tracker built around one question: what is actually left this month.",
    stack: ["CSS", "JavaScript"],
    shipped: "2026-12",
  
    showcase: true,
    shot: "/shots/clearcents.webp",
    live: "https://zaddywebbuilds.github.io/ClearCents-/",
  },
  {
    slug: "themoneygame",
    name: "The Money Game",
    repo: "themoneygame",
    category: "software",
    line: "Interactive product that teaches money decisions by making the player live with them.",
    stack: ["TypeScript", "Next.js"],
    shipped: "2026-12",
  
    showcase: true,
    shot: "/shots/themoneygame.webp",
    live: "https://zaddywebbuilds.github.io/themoneygame/",
  },
  {
    slug: "thewomanbook",
    name: "The Woman Book",
    repo: "thewomanbook",
    category: "websites",
    line: "Digital book product with a reading experience built for phones first.",
    stack: ["HTML", "CSS"],
    shipped: "2026-12",
  
    shot: "/shots/thewomanbook.webp",
    live: "https://zaddywebbuilds.github.io/thewomanbook/",
  },
  {
    slug: "monoceros",
    name: "Monoceros",
    repo: "MONOCEROS",
    category: "software",
    line: "Product build in TypeScript, shipped as a self-contained front end.",
    stack: ["TypeScript", "Next.js"],
    shipped: "2026-11",
  },
  {
    slug: "valoai",
    name: "ValoAI",
    repo: "valoai",
    category: "ai",
    line: "Front end and positioning site for an AI product.",
    stack: ["TypeScript", "Next.js"],
    shipped: "2026-08",
  
    showcase: true,
    shot: "/shots/valoai.webp",
    live: "https://zaddywebbuilds.github.io/valoai/",
  },
  {
    slug: "fastest-exchange",
    name: "fastest.exchange",
    repo: "fastest.exchange",
    category: "websites",
    line: "Rate and conversion interface for an exchange service, built to make the number the first thing you see.",
    stack: ["TypeScript", "Next.js"],
    shipped: "2026-08",
  
    showcase: true,
    shot: "/shots/fastest-exchange.webp",
    live: "https://zaddywebbuilds.github.io/fastest.exchange/",
  },

  // ------------------------------------------------------ Nigeria, client web
  {
    slug: "byjooy-fashion",
    name: "ByJooy Fashion",
    repo: "byjooyfashion",
    category: "websites",
    line: "Took a Lagos adire label off WhatsApp-only selling and onto a video-led storefront she updates herself, through a git-backed admin dashboard with no CMS to pay for.",
    stack: ["JavaScript", "GitHub Pages", "Git-based admin"],
    place: "Lagos, Nigeria",
    shipped: "2026-11",
    featured: true,
  
    showcase: true,
    shot: "/shots/byjooy-fashion.webp",
    live: "https://zaddywebbuilds.github.io/byjooyfashion/",
  },
  {
    slug: "hephzibah-schools",
    name: "Hephzibah Group of Schools",
    repo: "Hephzibah-Group-of-Schools",
    category: "websites",
    line: "Full school site from creche to secondary plus vocational, with an admissions path a parent can finish in one sitting.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Static export"],
    place: "Nigeria",
    shipped: "2026-12",
    featured: true,
  
    showcase: true,
    shot: "/shots/hephzibah-schools.webp",
    live: "https://zaddywebbuilds.github.io/Hephzibah-Group-of-Schools/",
  },
  {
    slug: "akunnama-farms",
    name: "Akunnama Farms",
    repo: "AKUNNAMA-FARMS",
    category: "websites",
    line: "Gave an Abia State livestock business a real storefront, built only from her own photography, with the investment page held back until she was ready to sell it.",
    stack: ["Next.js", "TypeScript", "GitHub Pages"],
    place: "Abia State, Nigeria",
    shipped: "2026-12",
    featured: true,
  
    showcase: true,
    shot: "/shots/akunnama-farms.webp",
    live: "https://zaddywebbuilds.github.io/AKUNNAMA-FARMS/",
  },
  {
    slug: "vellure",
    name: "Vellure",
    repo: "VELLURE-",
    category: "websites",
    line: "Direct-response sales page for a two-product wellness set, written to carry paid traffic and capture orders through a form rather than a checkout she would have to run.",
    stack: ["TypeScript", "Next.js", "GitHub Pages", "Form capture"],
    place: "Nigeria",
    shipped: "2026-12",
    featured: true,
  
    showcase: true,
    shot: "/shots/vellure.webp",
    live: "https://zaddywebbuilds.github.io/VELLURE-/",
  },
  {
    slug: "duchess-bakehouse",
    name: "Duchess Bakehouse",
    repo: "duchessbakehouse",
    category: "websites",
    line: "Cakes and small chops vendor moved from screenshots in a chat thread to a site with a real menu and an order path.",
    stack: ["HTML", "CSS", "GitHub Pages"],
    place: "Lagos, Nigeria",
    shipped: "2026-12",
    featured: true,
  
    shot: "/shots/duchess-bakehouse.webp",
    live: "https://zaddywebbuilds.github.io/duchessbakehouse/",
  },
  {
    slug: "moadop",
    name: "Moadop Herbal Tea",
    repo: "moadop",
    category: "websites",
    line: "Eye-wellness landing page written strictly to the approved regulatory indication, so the client can run it without a compliance problem.",
    stack: ["HTML", "CSS", "GitHub Pages"],
    place: "Nigeria",
    shipped: "2026-11",
    featured: true,
  
    showcase: true,
    shot: "/shots/moadop.webp",
    live: "https://zaddywebbuilds.github.io/moadop/",
  },
  {
    slug: "arthrolive",
    name: "ArthroLive Herbal Tea",
    repo: "ArthroLive-Herbal-Tea",
    category: "websites",
    line: "Product site for a joint-wellness tea, built on Astro for a near-zero JavaScript page weight.",
    stack: ["Astro", "GitHub Pages"],
    place: "Nigeria",
    shipped: "2026-11",
  
    showcase: true,
    shot: "/shots/arthrolive.webp",
    live: "https://zaddywebbuilds.github.io/ArthroLive-Herbal-Tea/",
  },
  {
    slug: "wendyherbal",
    name: "Wendy Herbal",
    repo: "wendyherbal",
    category: "websites",
    line: "Wellness brand site with the product range front and centre.",
    stack: ["TypeScript", "Next.js"],
    place: "Nigeria",
    shipped: "2026-11",
  
    shot: "/shots/wendyherbal.webp",
    live: "https://zaddywebbuilds.github.io/wendyherbal/",
  },
  {
    slug: "oyinbo-lounge",
    name: "Oyinbo Lounge",
    repo: "OYINBO-LOUNGE-RESTAURANT",
    category: "websites",
    line: "Restaurant and lounge site built so the menu and the reservation line are never more than one tap away.",
    stack: ["CSS", "HTML", "GitHub Pages"],
    place: "Nigeria",
    shipped: "2026-10",
  
    showcase: true,
    shot: "/shots/oyinbo-lounge.webp",
    live: "https://zaddywebbuilds.github.io/OYINBO-LOUNGE-RESTAURANT/",
  },
  {
    slug: "verefem",
    name: "Verefem",
    repo: "verefem",
    category: "websites",
    line: "Brand site for a women's wellness product line.",
    stack: ["HTML", "CSS"],
    place: "Nigeria",
    shipped: "2026-11",
  
    showcase: true,
    shot: "/shots/verefem.webp",
    live: "https://zaddywebbuilds.github.io/verefem/",
  },
  {
    slug: "adolescent-girl",
    name: "Adolescent Girl",
    repo: "adolescent-girl",
    category: "websites",
    line: "Campaign site for adolescent girl programming, written for the people it serves rather than for donors.",
    stack: ["TypeScript", "Next.js"],
    shipped: "2026-11",
  
    shot: "/shots/adolescent-girl.webp",
    live: "https://zaddywebbuilds.github.io/adolescent-girl/",
  },
  {
    slug: "isosha",
    name: "Isosha",
    repo: "isosha",
    category: "websites",
    line: "Brand and service site built as a fast static front end.",
    stack: ["JavaScript", "GitHub Pages"],
    shipped: "2026-11",
  
    showcase: true,
    shot: "/shots/isosha.webp",
    live: "https://zaddywebbuilds.github.io/isosha/",
  },
  {
    slug: "henaco-beverages",
    name: "Henaco Beverages",
    repo: "Henacobeverages",
    category: "websites",
    line: "Beverage company site with the product line and distribution enquiry in one flow.",
    stack: ["HTML", "CSS"],
    shipped: "2026-09",
  
    shot: "/shots/henaco-beverages.webp",
    live: "https://zaddywebbuilds.github.io/Henacobeverages/",
  },
  {
    slug: "bmp-clothing",
    name: "BMP Clothing",
    repo: "bmpclothing",
    category: "websites",
    line: "Clothing label storefront built static and fast.",
    stack: ["JavaScript", "GitHub Pages"],
    shipped: "2026-10",
  
    shot: "/shots/bmp-clothing.webp",
    live: "https://zaddywebbuilds.github.io/bmpclothing/",
  },
  {
    slug: "zaram-luxury-fragrance",
    name: "Zaram Luxury Fragrance",
    repo: "zaramluxuryfragrance",
    category: "websites",
    line: "Fragrance storefront with the catalogue built to be browsed on a phone.",
    stack: ["JavaScript", "GitHub Pages"],
    shipped: "2026-07",
  
    showcase: true,
    shot: "/shots/zaram-luxury-fragrance.webp",
    live: "https://zaddywebbuilds.github.io/zaramluxuryfragrance/",
  },
  {
    slug: "banglog-hair-magic",
    name: "Banglog Hair Magic",
    repo: "BANGLOGHAIRMAGIC",
    category: "websites",
    line: "Hair care brand site and product range.",
    stack: ["HTML", "CSS"],
    shipped: "2026-07",
  
    shot: "/shots/banglog-hair-magic.webp",
    live: "https://zaddywebbuilds.github.io/BANGLOGHAIRMAGIC/",
  },
  {
    slug: "body-butter-neutral",
    name: "Body Butter, Shopify",
    repo: "moisturizing-body-butter-neutral",
    category: "websites",
    line: "Custom Shopify theme work in Liquid for a body care product, delivered in two colourways of the same build.",
    stack: ["Liquid", "Shopify", "CSS"],
    shipped: "2026-10",
  
    shot: "/shots/body-butter-neutral.webp",
    live: "https://zaddywebbuilds.github.io/moisturizing-body-butter-neutral/",
  },

  // ----------------------------------------------- North America, client web
  {
    slug: "thank-heaven-4711",
    name: "Thank Heaven 4711",
    repo: "thankheaven4711",
    category: "websites",
    line: "Six-page oceanfront condo rental site on one cache-busted design system, carrying a 267 photo gallery and an automated daily content publisher that keeps the place indexed.",
    stack: [
      "HTML",
      "CSS",
      "Design system",
      "DeepSeek auto-publisher",
      "GitHub Pages",
    ],
    place: "Lahaina, Maui",
    shipped: "2026-12",
    featured: true,
    caseStudy: true,
  
    showcase: true,
    shot: "/shots/thank-heaven-4711.webp",
    live: "https://zaddywebbuilds.github.io/thankheaven4711/",
  },
  {
    slug: "hosted-havens",
    name: "Hosted Havens",
    repo: "hostedhaven",
    category: "websites",
    line: "Short-term rental management company site, with owner intake running through her existing Mailchimp survey rather than a form she would have to learn.",
    stack: ["Astro", "Mailchimp", "GitHub Pages"],
    place: "United States",
    shipped: "2026-11",
    featured: true,
  
    showcase: true,
    shot: "/shots/hosted-havens.webp",
    live: "https://zaddywebbuilds.github.io/hostedhaven/",
  },
  {
    slug: "park-city-ski-villa",
    name: "Park City Ski Villa",
    repo: "parkcityskivilla",
    category: "websites",
    line: "Ski property rental site built to sell the season before it sells the house.",
    stack: ["HTML", "CSS", "GitHub Pages"],
    place: "Park City, Utah",
    shipped: "2026-12",
    featured: true,
  
    showcase: true,
    shot: "/shots/park-city-ski-villa.webp",
    live: "https://zaddywebbuilds.github.io/parkcityskivilla/",
  },
  {
    slug: "kj-augusta-rentals",
    name: "KJ Augusta Rentals",
    repo: "KJ-Augusta-Rentals",
    category: "websites",
    line: "Rental property site for a peak-week market, where the booking window is the whole business.",
    stack: ["TypeScript", "Next.js"],
    place: "Augusta, Georgia",
    shipped: "2026-12",
  },
  {
    slug: "scottsdale-condo-rentals",
    name: "Scottsdale AZ Condo Rentals",
    repo: "scottsdaleazcondorentals",
    category: "websites",
    line: "Condo rental listing site for a snowbird market.",
    stack: ["HTML", "CSS"],
    place: "Scottsdale, Arizona",
    shipped: "2026-08",
  
    showcase: true,
    shot: "/shots/scottsdale-condo-rentals.webp",
    live: "https://zaddywebbuilds.github.io/scottsdaleazcondorentals/",
  },
  {
    slug: "dune-road-rental",
    name: "Dune Road Rental",
    repo: "duneroadrental",
    category: "websites",
    line: "Beach house rental site with the gallery doing the selling.",
    stack: ["HTML", "CSS"],
    place: "United States",
    shipped: "2026-08",
  
    showcase: true,
    shot: "/shots/dune-road-rental.webp",
    live: "https://zaddywebbuilds.github.io/duneroadrental/",
  },
  {
    slug: "starlit-stays",
    name: "Starlit Stays",
    repo: "StarlitStays",
    category: "websites",
    line: "Short-term stay brand site.",
    stack: ["HTML", "CSS"],
    shipped: "2026-08",
  
    shot: "/shots/starlit-stays.webp",
    live: "https://zaddywebbuilds.github.io/StarlitStays/",
  },
  {
    slug: "windmill-trails",
    name: "Windmill Trails",
    repo: "WindmillTrails",
    category: "websites",
    line: "Property and location site built static for speed on mobile data.",
    stack: ["HTML", "CSS"],
    shipped: "2026-09",
  
    shot: "/shots/windmill-trails.webp",
    live: "https://zaddywebbuilds.github.io/WindmillTrails/",
  },
  {
    slug: "amador-hotel",
    name: "Amador Hotel",
    repo: "amador-hotel",
    category: "websites",
    line: "Hotel site with rooms, rates and the booking path in a straight line.",
    stack: ["HTML", "CSS"],
    shipped: "2026-08",
  
    showcase: true,
    shot: "/shots/amador-hotel.webp",
    live: "https://zaddywebbuilds.github.io/amador-hotel/",
  },
  {
    slug: "rent-a-place",
    name: "Rent a Place",
    repo: "Rent-a-Place",
    category: "websites",
    line: "Rental listing front end.",
    stack: ["HTML", "CSS"],
    shipped: "2026-10",
  
    shot: "/shots/rent-a-place.webp",
    live: "https://zaddywebbuilds.github.io/Rent-a-Place/",
  },
  {
    slug: "febright-cleaning",
    name: "FebRight Cleaning Services",
    repo: "FebRight-Cleaning-Services---Calgary",
    category: "websites",
    line: "Calgary cleaning company site built to turn a search into a quote request, not a brochure visit.",
    stack: ["TypeScript", "Next.js", "GitHub Pages"],
    place: "Calgary, Canada",
    shipped: "2026-10",
    featured: true,
  
    showcase: true,
    shot: "/shots/febright-cleaning.webp",
    live: "https://zaddywebbuilds.github.io/FebRight-Cleaning-Services---Calgary/",
  },
  {
    slug: "rf-enterprise-edmonton",
    name: "R&F Enterprise Edmonton",
    repo: "RF-Enterprise-Edmonton",
    category: "websites",
    line: "Window cleaning business site for Edmonton, with service area and pricing answered before the call.",
    stack: ["HTML", "CSS", "GitHub Pages"],
    place: "Edmonton, Canada",
    shipped: "2026-10",
  
    shot: "/shots/rf-enterprise-edmonton.webp",
    live: "https://zaddywebbuilds.github.io/RF-Enterprise-Edmonton/",
  },
  {
    slug: "gta-exterior-vent-guys",
    name: "GTA Exterior Vent Guys",
    repo: "GTA-exterior-vent-guys",
    category: "websites",
    line: "Trades site for a Greater Toronto vent cleaning crew, built for the phone call it is meant to produce.",
    stack: ["HTML", "CSS", "GitHub Pages"],
    place: "Toronto, Canada",
    shipped: "2026-10",
  
    showcase: true,
    shot: "/shots/gta-exterior-vent-guys.webp",
    live: "https://zaddywebbuilds.github.io/GTA-exterior-vent-guys/",
  },
  {
    slug: "jose-cardoso-cleaning",
    name: "Jose Cardoso Cleaning Service",
    repo: "Jose-Cardoso-Cleaning-Service",
    category: "websites",
    line: "Carpet, upholstery and deep cleaning business in North York, with the service list written the way customers search for it.",
    stack: ["TypeScript", "Next.js"],
    place: "North York, Toronto",
    shipped: "2026-10",
  
    showcase: true,
    shot: "/shots/jose-cardoso-cleaning.webp",
    live: "https://zaddywebbuilds.github.io/Jose-Cardoso-Cleaning-Service/",
  },
  {
    slug: "sunshine-property-services",
    name: "Sunshine Property Services",
    repo: "sunhsine-property-services",
    category: "websites",
    line: "Property maintenance company site.",
    stack: ["HTML", "CSS"],
    shipped: "2026-10",
  
    shot: "/shots/sunshine-property-services.webp",
    live: "https://zaddywebbuilds.github.io/sunhsine-property-services/",
  },
  {
    slug: "down-property-restoration",
    name: "Down Property Restoration",
    repo: "downpropertyrestoration",
    category: "websites",
    line: "Restoration contractor site built for urgent, same-day enquiries.",
    stack: ["HTML", "CSS"],
    shipped: "2026-10",
  
    shot: "/shots/down-property-restoration.webp",
    live: "https://zaddywebbuilds.github.io/downpropertyrestoration/",
  },
  {
    slug: "leads-cleaning",
    name: "Leads Cleaning",
    repo: "Leadscleaning",
    category: "websites",
    line: "Cleaning company site and lead capture, shipped in two iterations.",
    stack: ["TypeScript", "Next.js"],
    shipped: "2026-10",
  
    shot: "/shots/leads-cleaning.webp",
    live: "https://zaddywebbuilds.github.io/Leadscleaning/",
  },

  // --------------------------------------------------------------- dental
  {
    slug: "dr-paul-andrews-dds",
    name: "Dr. Paul A. Andrews DDS",
    repo: "Dr.-Paul-A.-Andrews-DDS",
    category: "websites",
    line: "Dental practice site built around new patient booking and the procedures people actually search for.",
    stack: ["HTML", "CSS", "GitHub Pages"],
    place: "United States",
    shipped: "2026-11",
    featured: true,
  
    showcase: true,
    shot: "/shots/dr-paul-andrews-dds.webp",
    live: "https://zaddywebbuilds.github.io/Dr.-Paul-A.-Andrews-DDS/",
  },
  {
    slug: "havila-dental",
    name: "Havila Dental Clinic",
    repo: "Havila-Dental-Clinic",
    category: "websites",
    line: "Clinic site with treatments, team and appointment request in one clean pass.",
    stack: ["HTML", "CSS"],
    shipped: "2026-07",
  
    shot: "/shots/havila-dental.webp",
    live: "https://zaddywebbuilds.github.io/Havila-Dental-Clinic/",
  },
  {
    slug: "phil-dental",
    name: "Phil Dental Clinic",
    repo: "phildentalclinic",
    category: "websites",
    line: "Dental clinic site, static and fast.",
    stack: ["HTML", "CSS"],
    shipped: "2026-07",
  
    shot: "/shots/phil-dental.webp",
    live: "https://zaddywebbuilds.github.io/phildentalclinic/",
  },
  {
    slug: "clinica-dentaria-debbie-costa",
    name: "Clínica Dentária D. Debbie Costa",
    repo: "Cl-nica-Dent-ria-D.-Debbie-Costa",
    category: "websites",
    line: "Portuguese-language dental clinic site.",
    stack: ["HTML", "CSS"],
    shipped: "2026-07",
  
    shot: "/shots/clinica-dentaria-debbie-costa.webp",
    live: "https://zaddywebbuilds.github.io/Cl-nica-Dent-ria-D.-Debbie-Costa/",
  },

  // ------------------------------------------------------- services & brands
  {
    slug: "zeus-engineering",
    name: "Zeus Engineering",
    repo: "zeusengineering",
    category: "websites",
    line: "Engineering firm site with capability and project credibility up front.",
    stack: ["TypeScript", "Next.js"],
    shipped: "2026-09",
  
    showcase: true,
    shot: "/shots/zeus-engineering.webp",
    live: "https://zaddywebbuilds.github.io/zeusengineering/",
  },
  {
    slug: "mvn-associates",
    name: "MVN Associates",
    repo: "mvnassociates",
    category: "websites",
    line: "Professional services firm site.",
    stack: ["TypeScript", "Next.js"],
    shipped: "2026-10",
  
    shot: "/shots/mvn-associates.webp",
    live: "https://zaddywebbuilds.github.io/mvnassociates/",
  },
  {
    slug: "alphacoasia",
    name: "AlphaCoAsia",
    repo: "AlphaCoAsia",
    category: "websites",
    line: "Content-led site built in MDX so the client's writing is the structure, not an afterthought.",
    stack: ["MDX", "Next.js", "TypeScript"],
    place: "Asia",
    shipped: "2026-12",
  
    shot: "/shots/alphacoasia.webp",
    live: "https://zaddywebbuilds.github.io/AlphaCoAsia/",
  },
  {
    slug: "cer-green",
    name: "cer.green",
    repo: "cer.green",
    category: "websites",
    line: "Sustainability-facing brand site.",
    stack: ["TypeScript", "Next.js"],
    shipped: "2026-12",
  
    shot: "/shots/cer-green.webp",
    live: "https://zaddywebbuilds.github.io/cer.green/",
  },
  {
    slug: "moving-train-social-club",
    name: "Moving Train Social Club",
    repo: "Moving-Train-Social-Club-International",
    category: "websites",
    line: "Membership and community organisation site.",
    stack: ["TypeScript", "Next.js"],
    shipped: "2026-07",
  
    shot: "/shots/moving-train-social-club.webp",
    live: "https://zaddywebbuilds.github.io/Moving-Train-Social-Club-International/",
  },
  {
    slug: "montessy-empire-paris",
    name: "Montessy Empire Paris",
    repo: "Montessy_empireparis",
    category: "websites",
    line: "Brand site for a Paris label.",
    stack: ["TypeScript", "Next.js"],
    place: "Paris, France",
    shipped: "2026-08",
  
    shot: "/shots/montessy-empire-paris.webp",
    live: "https://zaddywebbuilds.github.io/Montessy_empireparis/",
  },
  {
    slug: "shree-govind-bhog",
    name: "ShreeGovind Bhog",
    repo: "ShreeGovind-Bhog",
    category: "websites",
    line: "Food brand site built for a catalogue that keeps growing.",
    stack: ["HTML", "CSS"],
    shipped: "2026-09",
  
    shot: "/shots/shree-govind-bhog.webp",
    live: "https://zaddywebbuilds.github.io/ShreeGovind-Bhog/",
  },
  {
    slug: "the-best-barber-shop",
    name: "The Best Barber Shop",
    repo: "THE-BEST-BARBER-SHOP",
    category: "websites",
    line: "Barber shop site with the cut list, the chair and the booking link in one screen.",
    stack: ["TypeScript", "Next.js"],
    shipped: "2026-08",
  
    showcase: true,
    shot: "/shots/the-best-barber-shop.webp",
    live: "https://zaddywebbuilds.github.io/THE-BEST-BARBER-SHOP/",
  },
  {
    slug: "733-barber-shop",
    name: "733 Barber Shop",
    repo: "733-barber-shop",
    category: "websites",
    line: "Barber shop site built on the same booking-first pattern.",
    stack: ["TypeScript", "Next.js"],
    shipped: "2026-08",
  
    shot: "/shots/733-barber-shop.webp",
    live: "https://zaddywebbuilds.github.io/733-barber-shop/",
  },
  {
    slug: "ed-vi-hair-barber",
    name: "ED VI Hair Barber",
    repo: "ED-VI-Hair-Barber",
    category: "websites",
    line: "Barber and hair studio site.",
    stack: ["TypeScript", "Next.js"],
    shipped: "2026-07",
  
    shot: "/shots/ed-vi-hair-barber.webp",
    live: "https://zaddywebbuilds.github.io/ED-VI-Hair-Barber/",
  },
  {
    slug: "le-barber-shop",
    name: "Le Barber Shop",
    repo: "Le-Barber-Shop",
    category: "websites",
    line: "Barber shop site, static build.",
    stack: ["JavaScript"],
    shipped: "2026-07",
  
    shot: "/shots/le-barber-shop.webp",
    live: "https://zaddywebbuilds.github.io/Le-Barber-Shop/",
  },
  {
    slug: "floraher",
    name: "Floraher",
    repo: "floraher",
    category: "websites",
    line: "Florist and gifting brand site.",
    stack: ["HTML", "CSS"],
    shipped: "2026-07",
  
    shot: "/shots/floraher.webp",
    live: "https://zaddywebbuilds.github.io/floraher/",
  },
  {
    slug: "raymond-cheung",
    name: "Raymond Cheung",
    repo: "Raymondcheung",
    category: "websites",
    line: "Personal professional site.",
    stack: ["TypeScript", "Next.js"],
    shipped: "2026-07",
  
    shot: "/shots/raymond-cheung.webp",
    live: "https://zaddywebbuilds.github.io/Raymondcheung/",
  },
  {
    slug: "bennett-webinar",
    name: "Bennett Webinar",
    repo: "bennettwebinar",
    category: "websites",
    line: "Webinar registration page built to do one job and nothing else.",
    stack: ["HTML", "CSS"],
    shipped: "2026-10",
  
    shot: "/shots/bennett-webinar.webp",
    live: "https://zaddywebbuilds.github.io/bennettwebinar/",
  },
  {
    slug: "powa",
    name: "Powa",
    repo: "powa",
    category: "software",
    line: "Python tooling project, built to automate a job that was being done by hand.",
    stack: ["Python"],
    shipped: "2026-11",
  
    shot: "/shots/powa.webp",
    live: "https://zaddywebbuilds.github.io/powa/",
  },
  {
    slug: "zaram-leadflow",
    name: "Zaram LeadFlow",
    repo: "ZaramLeadFlow",
    category: "crm",
    line: "Lead flow dashboard used to run the studio's own outreach pipeline.",
    stack: ["HTML", "JavaScript", "Dashboard"],
    shipped: "2026-10",
  
    showcase: true,
    shot: "/shots/zaram-leadflow.webp",
    live: "https://zaddywebbuilds.github.io/ZaramLeadFlow/",
  },
];

export const CASE_STUDY_SLUGS = projects
  .filter((p) => p.caseStudy)
  .map((p) => p.slug);

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

/** Headline numbers. Derived, never hand-typed. */
export const stats = {
  /** Public repositories on GitHub. */
  repos: 66,
  /** Builds catalogued in this file. */
  builds: projects.length,
  /** Countries served across the client work. */
  countries: 6,
  /** Delivery categories shipped in. */
  categories: Object.keys(CATEGORY_LABEL).length,
};
