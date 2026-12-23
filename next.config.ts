import type { NextConfig } from "next";

// Set NEXT_PUBLIC_BASE_PATH to "/repo-name" when deploying to a GitHub Pages
// project path. Leave it unset for a custom domain or a user/org Pages site.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Keep Turbopack from walking up to the home directory for a lockfile.
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  output: "export",
  trailingSlash: true,
  basePath,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
