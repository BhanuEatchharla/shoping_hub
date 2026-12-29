import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  // Cache Components (and Partial Prefetching, which requires it) are disabled:
  // on Cloudflare Workers (OpenNext) they make every request hang, and the
  // runtime kills it with Error 1101.
  // Re-enable once https://github.com/opennextjs/opennextjs-cloudflare/pull/1318 lands.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
