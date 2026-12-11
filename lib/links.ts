"use client";

import { usePathname } from "next/navigation";

/** Links to sections work from the home page and from project pages. */
export function useSectionHref() {
  const pathname = usePathname();
  return (hash: string) => (pathname === "/" ? hash : `/${hash}`);
}
