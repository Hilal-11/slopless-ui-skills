import { Coffee, Star } from "lucide-react";
import { GitHubMark } from "@/components/site/github-mark";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const sizes = {
  xs: { coffee: "h-7 gap-1 rounded-[8px] px-2.5 text-[12px] [&_svg]:size-3.5", star: "size-7 rounded-[8px]", mark: "size-3.5" },
  sm: { coffee: "h-8 gap-1.5 rounded-[8px] px-3 text-[13px] [&_svg]:size-3.5", star: "size-8 rounded-[8px]", mark: "size-[15px]" },
  md: { coffee: "h-10 gap-2 rounded-[10px] px-4 text-sm [&_svg]:size-4", star: "size-10 rounded-[10px]", mark: "size-[18px]" },
};

type Size = keyof typeof sizes;

/** The Buy Me a Coffee button, in its own yellow so it reads the same in both themes. */
export function CoffeeButton({ size = "md", className }: { size?: Size; className?: string }) {
  return (
    <a
      href={site.coffee}
      target="_blank"
      rel="noopener"
      className={cn(
        "relative z-10 inline-flex shrink-0 items-center justify-center bg-[#ffdd00] font-semibold whitespace-nowrap text-black shadow-[inset_0_-1px_0_rgb(0_0_0/0.12)] ring-1 ring-black/10 transition-[background-color,transform] duration-[120ms] select-none hover:bg-[#ffd000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand active:scale-[0.98]",
        sizes[size].coffee,
        size === "xs" && "max-[359px]:w-7 max-[359px]:px-0",
        className,
      )}
    >
      <Coffee aria-hidden strokeWidth={2} />
      {/* On the narrowest phones the xs button keeps only its cup, so the header still fits. */}
      <span className={size === "xs" ? "max-[359px]:sr-only" : undefined}>Buy me a coffee</span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

/**
 * Icon-only link to star the repository: the GitHub mark with a small star on its corner.
 * A tooltip says what it does on hover and keyboard focus; `tooltip` picks its side so it
 * never runs off the screen (below in headers, above in footers). `attract` adds a
 * moving arc of light on the border (see globals.css), which pulls the eye to the button.
 */
export function StarButton({
  size = "md",
  tooltip = "top",
  attract = false,
  className,
}: {
  size?: Size;
  tooltip?: "top" | "bottom";
  attract?: boolean;
  className?: string;
}) {
  return (
    <a
      href={site.github}
      target="_blank"
      rel="noopener"
      aria-label="Star SloplessUI on GitHub (opens in a new tab)"
      className={cn(
        "group/star relative inline-flex shrink-0 items-center justify-center border border-line bg-surface-2 text-fg-muted transition-[background-color,color,border-color,transform] duration-[120ms] select-none hover:border-line-strong hover:bg-surface-3 hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand active:scale-[0.96]",
        sizes[size].star,
        attract && "star-hole",
        className,
      )}
    >
      <span className="relative">
        <GitHubMark className={sizes[size].mark} />
        <Star
          aria-hidden
          strokeWidth={0}
          className="absolute -top-1.5 -right-2 size-3 fill-fg-subtle stroke-surface-2 transition-colors duration-[120ms] [stroke-width:3px] [paint-order:stroke] group-hover/star:fill-[#ffdd00] group-hover/star:stroke-surface-3 group-focus-visible/star:fill-[#ffdd00]"
        />
      </span>
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute right-0 z-50 rounded-md border border-line-strong bg-surface-3 px-2 py-1 text-[12px] font-medium whitespace-nowrap text-fg opacity-0 shadow-md transition-[opacity,translate] duration-150",
          tooltip === "top"
            ? "bottom-full mb-2 translate-y-1 group-hover/star:translate-y-0 group-focus-visible/star:translate-y-0"
            : "top-full mt-2 -translate-y-1 group-hover/star:translate-y-0 group-focus-visible/star:translate-y-0",
          "group-hover/star:opacity-100 group-focus-visible/star:opacity-100",
        )}
      >
        Star on GitHub
      </span>
    </a>
  );
}

/** Buy me a coffee, with the star button on its right. Used in the docs header, footer and pricing. */
export function SupportButtons({
  size = "md",
  tooltip = "top",
  fill = false,
  attract = false,
  className,
}: {
  size?: Size;
  tooltip?: "top" | "bottom";
  /** Add the moving arc of light to the star button. */
  attract?: boolean;
  /** Stretch the coffee button to fill the row (pricing cards). */
  fill?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <CoffeeButton size={size} className={fill ? "flex-1" : undefined} />
      <StarButton size={size} tooltip={tooltip} attract={attract} />
    </div>
  );
}
