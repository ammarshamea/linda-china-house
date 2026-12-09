import type { NextConfig } from "next";

// STATIC_EXPORT=true builds a plain static site into `out/` (used for GitHub Pages).
// NEXT_PUBLIC_BASE_PATH is the sub-path the site is served from, e.g. "/linda-china-house".
const staticExport = process.env.STATIC_EXPORT === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  // Cache Components is not supported together with a static export yet.
  cacheComponents: !staticExport,
  partialPrefetching: !staticExport,
  ...(staticExport && {
    output: "export",
    trailingSlash: true,
    images: { loader: "custom", loaderFile: "./src/lib/imageLoader.ts" },
  }),
  ...(basePath && { basePath }),
  // 404 page for URLs outside the /zh and /ar trees (there is no single root layout).
  experimental: { globalNotFound: true },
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
