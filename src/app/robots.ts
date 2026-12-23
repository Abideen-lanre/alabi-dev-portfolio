import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";

// Generates robots.txt allowing indexing and pointing crawlers to sitemap.xml when a site URL is configured.
export default function robots(): MetadataRoute.Robots {
  const baseRules: MetadataRoute.Robots = {
    rules: {
      userAgent: "*",
      allow: "/",
    },
  };

  if (!SITE_URL) return baseRules;

  return {
    ...baseRules,
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
