"use client";

import { Download } from "@/components/icons";
import { Magnetic } from "@/components/motion";

export function PrintCvButton({
  label = "Download CV",
  variant = "solid",
}: {
  label?: string;
  variant?: "solid" | "outline";
}) {
  const style =
    variant === "solid"
      ? "bg-lime text-ink hover:bg-lime-bright"
      : "border border-white/15 bg-white/[0.03] text-bone hover:border-lime/40 hover:text-lime";

  return (
    <Magnetic strength={8}>
      <button
        type="button"
        onClick={() => window.print()}
        className={`group inline-flex items-center gap-2.5 rounded-full px-5 py-3 text-[13px] font-medium transition-colors duration-300 ${style}`}
        aria-label="Download CV as a PDF. This opens the print dialog."
      >
        <Download className="transition-transform duration-300 group-hover:translate-y-0.5" />
        {label}
      </button>
    </Magnetic>
  );
}
