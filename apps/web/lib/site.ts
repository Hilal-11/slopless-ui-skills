/**
 * The site's public address. Set NEXT_PUBLIC_SITE_URL (no trailing slash) in
 * Vercel or apps/web/.env.local to move to a custom domain; nothing else changes.
 */
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://slopless-ui-skills.vercel.app").replace(/\/+$/, "");

export const site = {
  name: "SloplessUI",
  url: siteUrl,
  tagline: "Your AI writes code. We make it look designed.",
  description:
    "Agentic UI/UX skills that teach AI coding agents to build interfaces that look designed, on web and mobile.",
  github: "https://github.com/Hilal-11/slopless-ui-skills",
  /** Buy Me a Coffee page. */
  coffee: "https://buymeacoffee.com/hilal_11",
} as const;

/** An item without a link opens the products menu. */
export const mainNav = [
  { href: "/docs", label: "Docs" },
  { href: "/skills", label: "Skills" },
  { href: "/showcase", label: "Showcase" },
  { href: null, label: "Products" },
  { href: "/pricing", label: "Pricing" },
  { href: "/changelog", label: "Changelog" },
] as const;

const repoFile = (name: string) => `${site.github}/blob/main/${name}`;

/** Links that start with http open on another site and get an arrow. */
export const footerNav = [
  {
    title: "Product",
    links: [
      { href: "/skills", label: "Skills" },
      { href: "/showcase", label: "Showcase" },
      { href: "/presets", label: "Presets" },
      { href: "/docs/skills/devtool-noir-agent-skill", label: "Devtool Noir" },
      { href: "/pricing", label: "Pricing" },
      { href: "/changelog", label: "Changelog" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/docs", label: "Documentation" },
      { href: "/docs/installation", label: "Installation" },
      { href: "/docs/agents", label: "Agents" },
      { href: "/docs/design-profile", label: "Design profile" },
      { href: "/docs/cli", label: "CLI" },
      { href: "/docs/faq", label: "FAQ" },
      { href: "/docs/status", label: "Project status" },
    ],
  },
  {
    title: "Frameworks",
    links: [
      { href: "/docs/frameworks/react", label: "React" },
      { href: "/docs/frameworks/nextjs", label: "Next.js" },
      { href: "/docs/frameworks/vue", label: "Vue" },
      { href: "/docs/frameworks/sveltekit", label: "SvelteKit" },
      { href: "/docs/frameworks/astro", label: "Astro" },
      { href: "/docs/frameworks/tailwind", label: "Tailwind CSS" },
      { href: "/docs/frameworks/shadcn", label: "shadcn/ui" },
    ],
  },
  {
    title: "Community",
    links: [
      { href: site.github, label: "GitHub" },
      { href: repoFile("CONTRIBUTING.md"), label: "Contributing" },
      { href: repoFile("CODE_OF_CONDUCT.md"), label: "Code of conduct" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/terms", label: "Terms" },
      { href: "/privacy", label: "Privacy" },
      { href: repoFile("LICENSE"), label: "MIT License" },
      { href: repoFile("SECURITY.md"), label: "Security" },
      { href: repoFile("ACCESSIBILITY.md"), label: "Accessibility" },
    ],
  },
] as const;

/** Agents in the footer's top row, each linked to its setup guide. */
export const footerAgents = [
  { name: "Claude Code", slug: "claude-code" },
  { name: "Cursor", slug: "cursor" },
  { name: "GitHub Copilot", slug: "copilot" },
  { name: "Codex", slug: "codex" },
  { name: "Windsurf", slug: "windsurf" },
  { name: "Gemini CLI", slug: "gemini-cli" },
  { name: "Cline", slug: "cline" },
] as const;

export const agents = [
  "Claude Code",
  "Cursor",
  "GitHub Copilot",
  "Windsurf",
  "Codex",
  "Gemini CLI",
  "Cline",
] as const;
