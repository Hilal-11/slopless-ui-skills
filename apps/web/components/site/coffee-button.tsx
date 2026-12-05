import { Coffee } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const sizes = {
  sm: "h-8 gap-1.5 rounded-[8px] px-3 text-[13px] [&_svg]:size-3.5",
  md: "h-10 gap-2 rounded-[10px] px-4 text-sm [&_svg]:size-4",
};

/** The Buy Me a Coffee button, in its own yellow so it reads the same in both themes. */
export function CoffeeButton({ size = "md", className }: { size?: keyof typeof sizes; className?: string }) {
  return (
    <a
      href={site.coffee}
      target="_blank"
      rel="noopener"
      className={cn(
        "inline-flex shrink-0 items-center justify-center font-semibold whitespace-nowrap text-black shadow-[inset_0_-1px_0_rgb(0_0_0/0.12)] ring-1 ring-black/10 transition-[background-color,transform] duration-[120ms] select-none hover:bg-[#ffd000] active:scale-[0.98]",
        "bg-[#ffdd00]",
        sizes[size],
        className,
      )}
    >
      <Coffee aria-hidden strokeWidth={2} />
      Buy me a coffee
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
