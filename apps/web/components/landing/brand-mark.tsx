import { logos } from "@/components/landing/logos";

/** Draws a brand logo by name, on the grid its path was drawn for. */
export function BrandMark({ name, className }: { name: string; className?: string }) {
  const logo = logos.find((entry) => entry.name === name);
  if (!logo) return null;
  return (
    <svg aria-hidden viewBox={logo.viewBox ?? "0 0 24 24"} fill="currentColor" className={className}>
      <path d={logo.path} />
    </svg>
  );
}
