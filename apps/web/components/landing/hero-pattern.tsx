import type { CSSProperties } from "react";

/** Height (%) and strength of each band, from the screen edge to the center. */
const bands = [
  [80, 1],
  [66, 0.92],
  [75, 0.8],
  [58, 0.72],
  [69, 0.58],
  [54, 0.5],
  [62, 0.4],
  [48, 0.34],
  [56, 0.27],
  [44, 0.22],
  [50, 0.17],
  [40, 0.13],
];

const columns = [...bands, ...bands.toReversed()];

/** Grain, a soft light and tall bands behind the hero. It starts above the header. */
export function HeroPattern() {
  return (
    <div aria-hidden className="hero-pattern mask-b-from-80% mask-b-to-100%">
      <div className="hero-bands">
        {columns.map(([height, strength], i) => (
          <span
            key={i}
            style={
              {
                // The right side is a little taller, so the two sides are not a mirror.
                height: `${i < bands.length ? height : height + (i % 3) * 3}%`,
                opacity: strength,
                "--i": (i * 5) % 8,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}
