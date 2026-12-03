import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight, ChevronRight, LoaderCircle } from "lucide-react";
import { Pattern } from "@/components/ui/pattern";
import { cn } from "@/lib/utils";

const button = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 font-medium whitespace-nowrap transition-[background-color,border-color,color,transform] duration-[120ms] ease-out select-none active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      variant: {
        primary: "btn-primary rounded-full",
        secondary:
          "rounded-full border border-line bg-surface-3 text-fg shadow-highlight hover:border-line-strong hover:bg-surface-4",
        ghost: "rounded-full text-fg-muted hover:bg-surface-3 hover:text-fg",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-10 px-5 text-sm",
        lg: "h-12 px-6 text-[15px]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type Style = VariantProps<typeof button> & { arrow?: boolean };

function Texture({ variant }: Pick<Style, "variant">) {
  if (variant && variant !== "primary") return null;
  return <Pattern strength={7} ripple className="btn-texture" />;
}

function Arrow() {
  return (
    <ArrowRight
      aria-hidden
      strokeWidth={1.5}
      className="size-4 transition-transform duration-[120ms] group-hover/button:translate-x-0.5"
    />
  );
}

export function Button({
  variant,
  size,
  arrow,
  loading,
  disabled,
  className,
  children,
  ...props
}: ComponentProps<"button"> & Style & { loading?: boolean }) {
  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(button({ variant, size }), className)}
      {...props}
    >
      <Texture variant={variant} />
      {children}
      {loading ? (
        <LoaderCircle aria-hidden strokeWidth={1.5} className="size-4 animate-spin" />
      ) : arrow ? (
        <Arrow />
      ) : null}
    </button>
  );
}

export function ButtonLink({
  variant,
  size,
  arrow,
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & Style) {
  return (
    <Link className={cn(button({ variant, size }), className)} {...props}>
      <Texture variant={variant} />
      {children}
      {arrow ? <Arrow /> : null}
    </Link>
  );
}

export function TextLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group/link inline-flex items-center gap-1 rounded-xs text-sm font-medium text-brand underline-offset-4 hover:underline active:opacity-80",
        className,
      )}
    >
      {children}
      <ChevronRight
        aria-hidden
        strokeWidth={1.5}
        className="size-4 transition-transform duration-[120ms] group-hover/link:translate-x-0.5"
      />
    </Link>
  );
}
