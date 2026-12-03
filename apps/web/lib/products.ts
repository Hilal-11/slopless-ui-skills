import type { StaticImageData } from "next/image";
import kashmirValley from "@/public/products/kashmirValley.png";
import localhostui from "@/public/products/localhostui.png";
import prettybills from "@/public/products/prettybills.png";
import snaplnk from "@/public/products/snaplnk.png";
import tensorlm from "@/public/products/tesnorLM.png";

export type Product = {
  name: string;
  image: StaticImageData;
  /** Logo in /public. */
  icon: string;
  /** Without a link the product is listed, but cannot be clicked. */
  href?: string;
  description?: string;
};

export const products: Product[] = [
  {
    name: "LocalhostUI",
    href: "https://localhostui.com",
    description: "Copy-paste React components",
    image: localhostui,
    icon: "/products/icons/localhostui.svg",
  },
  {
    name: "Snaplnk",
    href: "https://snaplnk.pro",
    description: "Short links with click analytics",
    image: snaplnk,
    icon: "/products/icons/snaplnk.svg",
  },
  {
    name: "PrettyBills",
    href: "https://prettybills.com",
    description: "Free GST invoices",
    image: prettybills,
    icon: "/products/icons/prettybills.png",
  },
  { name: "Kashmir Valley", image: kashmirValley, icon: "/products/icons/kashmir-valley.svg" },
  {
    name: "TensorLM",
    description: "Learn from your documents with AI",
    image: tensorlm,
    icon: "/products/icons/tensorlm.svg",
  },
];
