import type { NextConfig } from "next";

// Pictures uploaded from the dashboard are served by Supabase Storage.
// Same default as src/lib/supabase/env.ts: the cloud project "linda-china-house".
const supabaseUrl = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL || "https://jogtzylklnobdiwykopq.supabase.co");
const isLocalSupabase = !!supabaseUrl && ["127.0.0.1", "localhost"].includes(supabaseUrl.hostname);

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: supabaseUrl
      ? [
          {
            protocol: supabaseUrl.protocol.replace(":", "") as "http" | "https",
            hostname: supabaseUrl.hostname,
            port: supabaseUrl.port,
            pathname: "/storage/v1/object/public/**",
          },
        ]
      : [],
    // Only for a local Supabase during development.
    dangerouslyAllowLocalIP: isLocalSupabase,
  },
  // 404 page for URLs outside the /ar and /zh trees and the dashboard.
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
