/**
 * The real SloplessUI skills. Every skill id follows one convention:
 * `<subject>-agent-skill`, lowercase kebab-case. The id is the folder name in
 * `.claude/skills`, the docs title and the name in `npx sloplessui add <id>`.
 */

export const ecosystems = [
  { id: "web", label: "Web", live: true },
  { id: "ios", label: "iOS", live: false },
  { id: "android", label: "Android", live: false },
] as const;

export type Ecosystem = (typeof ecosystems)[number]["id"];

export interface Shot {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  status: "available" | "coming-soon";
  ecosystems: Ecosystem[];
  /** One real screen built with the skill, shown on its card. */
  preview?: Shot;
  /** Details for available skills, shown on the skill's showcase page. */
  details?: {
    version: string;
    stack: string;
    useFor: string;
    /** The live product the screens come from. */
    source: { label: string; href: string };
    highlights: string[];
  };
}

export const skills: Skill[] = [
  {
    id: "devtool-noir-agent-skill",
    name: "Devtool Noir",
    description: "A dark, quiet look for developer tools: near-black surfaces, hairline borders, one accent. This website is built with it.",
    status: "available",
    ecosystems: ["web"],
    preview: { src: "/skills/devtool-noir-agent-skill/landing.webp", width: 1400, height: 799, alt: "The SloplessUI home page, built with Devtool Noir" },
    details: {
      version: "0.1.0",
      stack: "Any web stack; tokens for Tailwind CSS and plain CSS",
      useFor: "Landing pages, docs, pricing, dashboards and apps for technical products",
      source: { label: "SloplessUI", href: "https://slopless-ui-skills.vercel.app" },
      highlights: [
        "About 95% of the screen is neutral; one accent carries meaning",
        "Depth from surface steps and hairline borders, not shadows",
        "Large, tight display type with monospace for technical text",
        "Real product UI, code and terminals instead of decoration",
      ],
    },
  },
  {
    id: "pretty-ui-agent-skill",
    name: "Pretty UI",
    description: "Calm, light-first product UI: neutral greys, one brand blue on the main action, solid buttons with a hard shadow and dense 13px app type. Taken from PrettyBills.",
    status: "available",
    ecosystems: ["web"],
    preview: { src: "/skills/pretty-ui-agent-skill/landing.webp", width: 1293, height: 938, alt: "The PrettyBills landing page, built with Pretty UI" },
    details: {
      version: "0.1.0",
      stack: "React or Next.js, Tailwind CSS v4, shadcn/ui, lucide-react, Motion",
      useFor: "SaaS dashboards, admin and finance apps, tables, settings, auth, pricing and landing pages",
      source: { label: "PrettyBills", href: "https://pretty-bills-pro.vercel.app" },
      highlights: [
        "One brand blue, only on the main action, links, focus and selection",
        "Solid primary button with a hard bottom shadow and a 1px press",
        "Dense 13px app type, tight titles and tabular numbers",
        "Status as dot pills; regions split by hairlines, never nested cards",
      ],
    },
  },
  {
    id: "shadcn-ui-agent-skill",
    name: "shadcn/ui",
    description: "Rules for building with shadcn/ui so screens look designed instead of default.",
    status: "coming-soon",
    ecosystems: ["web"],
  },
  {
    id: "localhostui-agent-skill",
    name: "LocalhostUI",
    description: "Rules for using LocalhostUI's copy-paste React components the way they were designed.",
    status: "coming-soon",
    ecosystems: ["web"],
  },
  {
    id: "swiss-minimal-agent-skill",
    name: "Swiss Minimal",
    description: "A strict grid, bold sans-serif type, generous white space and one accent. For portfolios, studios and product sites.",
    status: "coming-soon",
    ecosystems: ["web"],
  },
  {
    id: "editorial-agent-skill",
    name: "Editorial",
    description: "Magazine-style reading: serif headlines, columns, pull quotes and strong images. For blogs, publications and long reads.",
    status: "coming-soon",
    ecosystems: ["web"],
  },
  {
    id: "data-dashboard-agent-skill",
    name: "Data Dashboard",
    description: "Dense, readable dashboards: tables, charts, filters and every state, calm at any size. For analytics and admin tools.",
    status: "coming-soon",
    ecosystems: ["web"],
  },
  {
    id: "ecommerce-agent-skill",
    name: "E-commerce",
    description: "Product-first storefronts: big images, clear prices, honest reviews and an easy checkout.",
    status: "coming-soon",
    ecosystems: ["web"],
  },
  {
    id: "neo-brutalism-agent-skill",
    name: "Neo-brutalism",
    description: "Thick outlines, flat bright colours and hard offset shadows, used with restraint. For playful launches and consumer apps.",
    status: "coming-soon",
    ecosystems: ["web"],
  },
  {
    id: "glassmorphism-agent-skill",
    name: "Glassmorphism",
    description: "Frosted panels over a calm colour field, with readable contrast and real depth. For media, music and spatial-style apps.",
    status: "coming-soon",
    ecosystems: ["web"],
  },
];

/** Every skill's docs page lives at /docs/skills/<id>. */
export const skillHref = (skill: Skill) => `/docs/skills/${skill.id}`;

/** Skills with screens in the showcase get a page at /showcase/<id>. */
export const showcaseHref = (id: string) => `/showcase/${id}`;

/** Real screens built with a skill, for /showcase and the skill docs. Nothing here is a mockup. */
export interface ShowcaseItem extends Shot {
  skill: Skill["id"];
  title: string;
  project: string;
  /** The project's icon, shown in the corner of the tile. */
  icon: string;
  /** The live page the screen comes from. */
  href: string;
  ecosystem: Ecosystem;
}

/**
 * To add a screen: save a WebP (about 1400px wide, or 780px for a phone) in
 * public/skills/<skill-id>/, then add one line below. The showcase wall, the
 * skill's showcase page and its docs gallery all pick it up.
 */
const prettyBills = "https://pretty-bills-pro.vercel.app";
const pretty = (file: string, width: number, height: number, title: string, alt: string, path = "/"): ShowcaseItem => ({
  skill: "pretty-ui-agent-skill",
  src: `/skills/pretty-ui-agent-skill/${file}.webp`,
  width,
  height,
  title,
  alt,
  project: "PrettyBills",
  icon: "/products/icons/prettybills.png",
  href: `${prettyBills}${path}`,
  ecosystem: "web",
});
const noir = (file: string, width: number, height: number, title: string, alt: string, path = "/"): ShowcaseItem => ({
  skill: "devtool-noir-agent-skill",
  src: `/skills/devtool-noir-agent-skill/${file}.webp`,
  width,
  height,
  title,
  alt,
  project: "SloplessUI",
  icon: "/icon-dark.png",
  href: `https://slopless-ui-skills.vercel.app${path}`,
  ecosystem: "web",
});

export const showcase: ShowcaseItem[] = [
  pretty("landing", 1293, 938, "Landing page", "PrettyBills landing page with a centred hero, pixel rays and the app in a browser window"),
  noir("landing", 1400, 799, "Landing page", "SloplessUI landing page on a near-black canvas"),
  pretty("mobile-landing", 780, 1350, "Landing page, phone", "PrettyBills landing page on a phone"),
  noir("bento", 1400, 997, "Feature bento", "SloplessUI feature grid with animated product mockups"),
  pretty("invoices", 1291, 935, "Invoice list", "PrettyBills invoice list with status tabs, a stat strip and a table"),
  pretty("templates", 1400, 898, "Templates", "PrettyBills template gallery with invoice designs and filters", "/templates"),
  noir("mobile-pricing", 780, 1350, "Pricing, phone", "SloplessUI pricing page on a phone", "/pricing"),
  pretty("settings", 935, 719, "Settings, dark", "PrettyBills settings dialog in the dark theme with theme and font options"),
  noir("docs", 1400, 799, "Documentation", "SloplessUI docs page with a sidebar, framework grid and table of contents", "/docs/installation"),
  pretty("dashboard", 1600, 790, "Dashboard, first run", "PrettyBills dashboard with an empty state and an onboarding checklist"),
  pretty("pricing", 1207, 878, "Pricing, dark", "PrettyBills pricing page in the dark theme with a featured plan", "/pricing"),
  noir("signup", 1400, 799, "Sign up", "SloplessUI sign-up page with GitHub and email", "/signup"),
  pretty("mobile-pricing", 780, 1350, "Pricing, phone", "PrettyBills pricing page on a phone", "/pricing"),
  pretty("client", 1179, 945, "Client detail", "PrettyBills client page with a profile panel and tabs"),
  noir("docs-cli", 1400, 799, "CLI docs", "SloplessUI CLI docs page with install tabs and a commands table", "/docs/cli"),
  pretty("developers", 1400, 898, "Developer docs", "PrettyBills developer docs with a sidebar and code sample", "/developers"),
  noir("mobile-landing", 780, 1350, "Landing page, phone", "SloplessUI landing page on a phone"),
  pretty("auth", 980, 617, "Sign in, dark", "PrettyBills sign-in page with Google and email", "/login"),
  noir("pricing", 1400, 799, "Pricing", "SloplessUI pricing page with three plans", "/pricing"),
  pretty("help", 1400, 898, "Help center", "PrettyBills help center with guides and steps", "/help"),
  pretty("footer", 1381, 552, "Footer", "PrettyBills footer with link columns and a theme switch"),
];

export const skillById = (id: string) => skills.find((skill) => skill.id === id);
