import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allows local SVG placeholders (profile & project previews) to render cleanly via next/image
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
