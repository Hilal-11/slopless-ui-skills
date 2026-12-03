export const site = {
  name: "SloplessUI",
  url: "https://sloplessui.com",
  tagline: "Your AI writes code. We make it look designed.",
  description:
    "Agentic UI/UX skills that teach AI coding agents to build interfaces that look designed, on web and mobile.",
  github: "https://github.com/Hilal-11/slopless-ui-skills",
} as const;

/** An item without a link opens the products menu. */
export const mainNav = [
  { href: "/skills", label: "Skills" },
  { href: "/docs", label: "Docs" },
  { href: "/showcase", label: "Showcase" },
  { href: null, label: "Products" },
  { href: "/pricing", label: "Pricing" },
  { href: "/changelog", label: "Changelog" },
] as const;

export const footerNav = [
  {
    title: "Product",
    links: [
      { href: "/skills", label: "Skills" },
      { href: "/presets", label: "Presets" },
      { href: "/pricing", label: "Pricing" },
      { href: "/changelog", label: "Changelog" },
    ],
  },
  {
    title: "Developers",
    links: [
      { href: "/docs", label: "Documentation" },
      { href: "/docs/reference/cli", label: "CLI reference" },
      { href: "/docs/guides/agents", label: "Supported agents" },
      { href: site.github, label: "GitHub" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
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
