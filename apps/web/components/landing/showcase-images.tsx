import Image, { type StaticImageData } from "next/image";
import a1 from "@/public/landing-images/A1.png";
import a2 from "@/public/landing-images/A2.png";
import a3 from "@/public/landing-images/A3-safe.webp";
import b1 from "@/public/landing-images/B1.webp";
import b2 from "@/public/landing-images/B2.webp";
import c1 from "@/public/landing-images/C1-safe.webp";
import c2 from "@/public/landing-images/C2.png";
import c3 from "@/public/landing-images/C3.png";
import d1 from "@/public/landing-images/D1.png";
import d2 from "@/public/landing-images/D2.png";
import d3 from "@/public/landing-images/D3.png";
import beforeA1 from "@/public/landing-images/before/A1.webp";
import beforeA2 from "@/public/landing-images/before/A2.webp";
import beforeA3 from "@/public/landing-images/before/A3.webp";
import beforeB1 from "@/public/landing-images/before/B1.webp";
import beforeB2 from "@/public/landing-images/before/B2.webp";
import beforeC1 from "@/public/landing-images/before/C1.webp";
import beforeC2 from "@/public/landing-images/before/C2.webp";
import beforeC3 from "@/public/landing-images/before/C3.webp";
import beforeD1 from "@/public/landing-images/before/D1.webp";
import beforeD2 from "@/public/landing-images/before/D2.webp";
import beforeD3 from "@/public/landing-images/before/D3.webp";
import { cn } from "@/lib/utils";

type Layout = { tile: string; sizes: string; places: string[] };

// Each picture starts lower and further right than the one under it, and the last ones
// run off the frame.
const wide: Layout = {
  tile: "aspect-[16/10] w-[84%] md:w-[66%]",
  sizes: "(min-width: 1520px) 980px, (min-width: 768px) 66vw, 84vw",
  places: [
    "left-[4%] top-[14%] md:top-[9%] md:left-[6%]",
    "left-[20%] top-[34%] md:left-[30%] md:top-[28%]",
    "left-[38%] top-[53%] md:left-[54%] md:top-[48%]",
  ],
};
const pair: Layout = {
  tile: "aspect-[4/3] w-[86%] md:w-[58%]",
  sizes: "(min-width: 1520px) 860px, (min-width: 768px) 58vw, 86vw",
  places: [
    "left-[4%] top-[14%] md:top-[9%] md:left-[6%]",
    "left-[28%] top-[44%] md:left-[44%] md:top-[26%]",
  ],
};
const tall: Layout = {
  tile: "aspect-[9/10] w-[62%] md:w-[42%]",
  sizes: "(min-width: 1520px) 620px, (min-width: 768px) 42vw, 62vw",
  places: [
    "left-[4%] top-[14%] md:top-[9%] md:left-[6%]",
    "left-[25%] top-[28%] md:left-[31%] md:top-[22%]",
    "left-[48%] top-[44%] md:left-[56%] md:top-[36%]",
  ],
};

export const groups = {
  landing: { layout: wide, before: [beforeA1, beforeA2, beforeA3], after: [a1, a2, a3] },
  bento: { layout: pair, before: [beforeB1, beforeB2], after: [b1, b2] },
  product: { layout: wide, before: [beforeC1, beforeC2, beforeC3], after: [c1, c2, c3] },
  hero: { layout: tall, before: [beforeD1, beforeD2, beforeD3], after: [d1, d2, d3] },
} satisfies Record<string, { layout: Layout; before: StaticImageData[]; after: StaticImageData[] }>;

/** Pictures stacked from the top left to the bottom right, cut off at the frame. */
export function ImageStack({
  group,
  side,
}: {
  group: keyof typeof groups;
  side: "before" | "after";
}) {
  const { layout } = groups[group];
  return (
    <div aria-hidden className="relative h-full overflow-hidden bg-surface-1">
      {groups[group][side].map((image, index) => (
        <div
          key={image.src}
          className={cn(
            "absolute overflow-hidden rounded-md bg-surface-3 shadow-[0_0_0_1px_var(--line-strong),0_24px_64px_-16px_rgb(0_0_0/0.45)] md:rounded-lg",
            layout.tile,
            layout.places[index],
          )}
        >
          <Image
            src={image}
            alt=""
            fill
            sizes={layout.sizes}
            placeholder="blur"
            draggable={false}
            className="object-cover object-top"
          />
        </div>
      ))}
      <span
        className={cn(
          "absolute top-4 flex h-7 items-center rounded-full border border-line bg-canvas px-3 text-[13px] font-medium text-fg md:top-5",
          side === "before" ? "left-4 md:left-5" : "right-4 md:right-5",
        )}
      >
        {side === "before" ? "Before" : "After"}
      </span>
    </div>
  );
}
