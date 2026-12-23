import type { Metadata } from "next";
import { SITE_URL } from "@/lib/config";
import { site } from "@/data/site";

interface PageSeoOptions {
  title: string;
  description: string;
  path?: string;
}

// Builds consistent page metadata and Open Graph tags across all routes.
export function buildPageMetadata({
  title,
  description,
  path = "/",
}: PageSeoOptions): Metadata {
  const canonicalUrl = SITE_URL
    ? `${SITE_URL}${path === "/" ? "" : path}`
    : undefined;

  return {
    title,
    description,
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    openGraph: {
      title,
      description,
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
      siteName: site.brand,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
