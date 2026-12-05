import {
  Anton,
  Caveat,
  Fredoka,
  Instrument_Serif,
  Poiret_One,
  Press_Start_2P,
  VT323,
} from "next/font/google";

// Only the style previews use these, so none of them is preloaded.
const serif = Instrument_Serif({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--font-preview-serif", preload: false });
const pixel = Press_Start_2P({ weight: "400", subsets: ["latin"], variable: "--font-preview-pixel", preload: false });
const terminal = VT323({ weight: "400", subsets: ["latin"], variable: "--font-preview-terminal", preload: false });
const hand = Caveat({ subsets: ["latin"], variable: "--font-preview-hand", preload: false });
const condensed = Anton({ weight: "400", subsets: ["latin"], variable: "--font-preview-condensed", preload: false });
const rounded = Fredoka({ subsets: ["latin"], variable: "--font-preview-rounded", preload: false });
const deco = Poiret_One({ weight: "400", subsets: ["latin"], variable: "--font-preview-deco", preload: false });

/** Put on the root of any page that draws style previews. */
export const previewFontVariables = [serif, pixel, terminal, hand, condensed, rounded, deco]
  .map((font) => font.variable)
  .join(" ");
