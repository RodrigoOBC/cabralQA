import type { NextConfig } from "next";

const config: NextConfig = {
  turbopack: { root: process.cwd() },
  async redirects() {
    return [
      { source: "/", destination: "/pt", permanent: true },
      { source: "/archive", destination: "/pt/arquivo", permanent: true },
      { source: "/pensieve", destination: "/pt/blog", permanent: true },
      { source: "/arquivo", destination: "/pt/arquivo", permanent: true },
      { source: "/curriculo", destination: "/pt/curriculo", permanent: true },
      { source: "/blog", destination: "/pt/blog", permanent: true },
      { source: "/blog/:path*", destination: "/pt/blog/:path*", permanent: true },
      { source: "/projetos/:path*", destination: "/pt/projetos/:path*", permanent: true },
    ];
  },
};

export default config;
