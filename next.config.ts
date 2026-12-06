import type { NextConfig } from "next";

const config: NextConfig = {
  turbopack: { root: process.cwd() },
  async redirects() {
    return [
      { source: "/archive", destination: "/arquivo", permanent: true },
      { source: "/pensieve", destination: "/blog", permanent: true },
    ];
  },
};

export default config;
