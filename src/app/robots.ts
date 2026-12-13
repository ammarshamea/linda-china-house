import type { MetadataRoute } from "next";
import { INDEXABLE, SITE_URL } from "@/lib/seo/site";

/*
 * Crawling rules. This only tells well-behaved crawlers where not to spend time: the dashboard is
 * protected by sign-in (src/proxy.ts and every Server Action), not by this file.
 * Preview deployments ask not to be crawled at all, so only the production address is indexed.
 */
export default function robots(): MetadataRoute.Robots {
  if (!INDEXABLE) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/ar/admin", "/zh/admin", "/admin"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
