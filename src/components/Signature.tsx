"use client";

import { useEffect } from "react";
import { PORTFOLIO_URL } from "@/lib/config";

// Logs a styled author signature in the browser console once on mount.
export function Signature() {
  useEffect(() => {
    console.log(
      "%c⚡ Built by Alabi.Dev",
      "color: #ff9f1c; font-weight: 700; font-size: 14px;"
    );

    if (PORTFOLIO_URL) {
      console.log(`Want a site like this? Message me: ${PORTFOLIO_URL}`);
    }
  }, []);

  return null;
}
