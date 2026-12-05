import Image from "next/image";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import iconDark from "@/public/icon-dark.png";
import iconLight from "@/public/icon-light.png";

/**
 * The brand icon on its own. The light tile shows in the dark theme and the dark
 * tile in the light theme, so it always stands out; the name stays available to
 * screen readers.
 */
export function Logo({ size = 38, className }: { size?: number; className?: string }) {
  return (
    <span className={cn("relative inline-flex shrink-0", className)} style={{ width: size, height: size }}>
      <Image src={iconLight} alt="" width={size} height={size} priority className="theme-dark-only size-full object-contain" />
      <Image src={iconDark} alt="" width={size} height={size} priority className="theme-light-only size-full object-contain" />
      <span className="sr-only">{site.name}</span>
    </span>
  );
}
