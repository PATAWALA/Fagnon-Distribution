import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [{ source: "/produits", destination: "/catalogue", permanent: true },
      { source: "/sourcing", destination: "/services", permanent: true },
      { source: "/devis", destination: "/contact#devis", permanent: true },
      { source: "/accompagnement", destination: "/contact#accompagnement", permanent: true },
    ];
  },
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
