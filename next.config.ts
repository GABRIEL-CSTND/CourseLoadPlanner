import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The planner lives at /courses, so the home page sends visitors there.
  async redirects() {
    return [{ source: "/", destination: "/courses", permanent: false }];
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
};

export default nextConfig;
