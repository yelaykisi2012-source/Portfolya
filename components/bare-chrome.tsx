"use client";

import { useEffect } from "react";

/** Hides the site nav, cursor and scroll bar on full-screen standalone pages. */
export function BareChrome() {
  useEffect(() => {
    document.body.classList.add("chrome-hidden");
    return () => document.body.classList.remove("chrome-hidden");
  }, []);

  return null;
}
