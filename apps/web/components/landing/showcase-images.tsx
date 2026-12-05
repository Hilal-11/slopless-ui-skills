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

type Layout = { ratio: number; tile: string; sizes: string; places: string[] };

// Big pictures, each lower and further right than the one under it. In `pair` and `tall` the
// last ends at the right edge. In `wide`, on large screens, the second
// and third run off the right edge.
const wide: Layout = {
  ratio: 16 / 10,
  tile: "w-[92%] lg:w-[78%]",
  sizes: "(min-width: 1520px) 1130px, (min-width: 1024px) 78vw, 92vw",
  places: [
    "left-[2%] top-[13%] lg:left-[1.5%] lg:top-[8.5%]",
    "left-[4%] top-[32%] lg:left-[31%] lg:top-[28.5%]",
    "left-[6%] top-[51%] lg:left-[69%] lg:top-[48.5%]",
  ],
};
const pair: Layout = {
  ratio: 4 / 3,
  tile: "w-[90%] lg:w-[70%] xl:w-[64%]",
  sizes: "(min-width: 1520px) 930px, (min-width: 1280px) 64vw, (min-width: 1024px) 70vw, 90vw",
  places: [
    "left-[2%] top-[13%] lg:left-[1.5%] lg:top-[9%]",
    "left-[8%] top-[42%] lg:left-[28.5%] lg:top-[29%] xl:left-[34.5%]",
  ],
};
const tall: Layout = {
  ratio: 9 / 10,
  tile: "w-[70%] lg:w-[46%] xl:w-[43%]",
  sizes: "(min-width: 1520px) 630px, (min-width: 1280px) 43vw, (min-width: 1024px) 46vw, 70vw",
  places: [
    "left-[2%] top-[13%] lg:left-[1.5%] lg:top-[9%]",
    "left-[15%] top-[27%] lg:left-[27%] lg:top-[17%] xl:left-[28.5%]",
    "left-[28%] top-[41%] lg:left-[52.5%] lg:top-[25%] xl:left-[55.5%]",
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
  const { layout, after } = groups[group];
  return (
    <div aria-hidden className="relative h-full overflow-hidden bg-surface-1">
      {groups[group][side].map((image, index) => (
        <div
          key={image.src}
          // Both sides share one shape, wide enough that only the bottom is ever cropped.
          style={{ aspectRatio: Math.max(layout.ratio, after[index].width / after[index].height) }}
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
          side === "after" ? "left-4 md:left-5" : "right-4 md:right-5",
        )}
      >
        {side === "before" ? "Before" : "After"}
      </span>
    </div>
  );
}
