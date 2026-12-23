"use client";

import { Analytics } from "@vercel/analytics/next";

// Client wrapper for Vercel Analytics pageviews and custom events.
export function AnalyticsProvider() {
  return <Analytics />;
}
