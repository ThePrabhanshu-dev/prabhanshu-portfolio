import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Static export so the site can be hosted on GitHub Pages for free. */
  output: "export",
  /* Matches the repository name: https://theprabhanshu-dev.github.io/prabhanshu-portfolio */
  basePath: "/prabhanshu-portfolio",
  trailingSlash: true,
  images: {
    unoptimized: true,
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
