import Link from "next/link";
import { frameworkLogos, type FrameworkLogo } from "@/lib/framework-logos";

const frameworks: { name: string; href: string; logo: FrameworkLogo }[] = [
  { name: "Next.js", href: "/docs/frameworks/nextjs", logo: "nextjs" },
  { name: "Vite", href: "/docs/frameworks/react", logo: "vite" },
  { name: "React Router", href: "/docs/frameworks/react-router", logo: "reactRouter" },
  { name: "Astro", href: "/docs/frameworks/astro", logo: "astro" },
  { name: "Vue", href: "/docs/frameworks/vue", logo: "vue" },
  { name: "Nuxt", href: "/docs/frameworks/nuxt", logo: "nuxt" },
  { name: "SvelteKit", href: "/docs/frameworks/sveltekit", logo: "svelte" },
  { name: "Angular", href: "/docs/frameworks/angular", logo: "angular" },
  { name: "HTML and CSS", href: "/docs/frameworks/html", logo: "html" },
];

/** The framework picker on the Installation page. Each card opens that framework's guide. */
export function FrameworkGrid() {
  return (
    <ul className="not-prose my-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
      {frameworks.map(({ name, href, logo }) => (
        <li key={href}>
          <Link
            href={href}
            className="group flex h-28 flex-col items-center justify-center gap-3 rounded-lg border border-line bg-surface-1 transition-colors duration-150 hover:border-line-strong hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="size-8 fill-current text-fg-muted transition-colors duration-150 group-hover:text-fg"
            >
              <path d={frameworkLogos[logo]} />
            </svg>
            <span className="text-sm font-medium text-fg-muted transition-colors duration-150 group-hover:text-fg">
              {name}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
