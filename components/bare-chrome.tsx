"use client";

import { useEffect } from "react";

/** Hides the site nav, cursor and scroll bar on full-screen standalone pages. */
export function BareChrome() {
  useEffect(() => {
    document.documentElement.classList.add("chrome-hidden");
    document.body.classList.add("chrome-hidden");
    return () => {
      document.documentElement.classList.remove("chrome-hidden");
      document.body.classList.remove("chrome-hidden");
    };
  }, []);

  return null;
}
