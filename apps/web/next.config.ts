import type { NextConfig } from "next";
import { createMDX } from 'fumadocs-mdx/next';

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Skills were renamed to `<subject>-agent-skill`; keep the old docs links working.
  async redirects() {
    return [
      ["devtool-noir", "devtool-noir-agent-skill"],
      ["slopless-pretty-ui", "pretty-ui-agent-skill"],
      ["slopless-shadcn-ui", "shadcn-ui-agent-skill"],
      ["slopless-localhostui", "localhostui-agent-skill"],
    ].map(([from, to]) => ({ source: `/docs/skills/${from}`, destination: `/docs/skills/${to}`, permanent: true }));
  },
  async rewrites() {
    return [
      {
        source: '/docs/:path*.md',
        destination: '/llms.mdx/docs/:path*.md',
      },
      {
        source: '/docs/:path*.txt',
        destination: '/llms.mdx/docs/:path*.txt',
      },
    ];
  },
};

const withMDX = createMDX();

export default withMDX(nextConfig);
