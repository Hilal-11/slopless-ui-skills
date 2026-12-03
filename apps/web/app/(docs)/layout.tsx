import type { ReactNode } from "react";
import { RootProvider } from "fumadocs-ui/provider/next";

// The site has its own theme switch, so the Fumadocs one stays off.
export default function DocsRoot({ children }: { children: ReactNode }) {
  return <RootProvider theme={{ enabled: false }}>{children}</RootProvider>;
}
