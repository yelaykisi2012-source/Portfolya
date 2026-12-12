"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [pressed, setPressed] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 620, damping: 42, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 620, damping: 42, mass: 0.35 });
  const gx = useSpring(x, { stiffness: 90, damping: 22, mass: 0.7 });
  const gy = useSpring(y, { stiffness: 90, damping: 22, mass: 0.7 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;

    setEnabled(true);
    document.documentElement.classList.add("cursor-ready");

    const move = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      const target = (event.target as HTMLElement | null)?.closest?.("[data-cursor]");
      setLabel(target?.getAttribute("data-cursor") || null);
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);
    const out = (event: MouseEvent) => {
      if (!event.relatedTarget) setLabel(null);
    };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.addEventListener("mouseout", out);

    return () => {
      document.documentElement.classList.remove("cursor-ready");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.removeEventListener("mouseout", out);
    };
  }, [x, y]);

  /* Clear a label when the element under the pointer goes away. */
  useEffect(() => {
    const reset = () => setLabel(null);
    window.addEventListener("cursor-reset", reset);
    return () => window.removeEventListener("cursor-reset", reset);
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[120]">
      <motion.div
        className="absolute left-0 top-0 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 mix-blend-screen blur-2xl"
        style={{
          x: gx,
          y: gy,
          translateX: "-50%",
          translateY: "-50%",
          background:
            "radial-gradient(circle, rgba(214,255,63,0.16), rgba(214,255,63,0.03) 55%, transparent 70%)",
        }}
      />
      <motion.div
        className="absolute left-0 top-0 flex items-center justify-center rounded-full border border-lime/60 bg-lime/[0.06] backdrop-blur-[1px]"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: label ? 84 : pressed ? 26 : 40,
          height: label ? 84 : pressed ? 26 : 40,
          borderColor: label ? "rgba(214,255,63,0.9)" : "rgba(214,255,63,0.45)",
          backgroundColor: label ? "rgba(214,255,63,0.92)" : "rgba(214,255,63,0.04)",
        }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
      >
        {label ? (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink"
          >
            {label}
          </motion.span>
        ) : null}
      </motion.div>
      <motion.div
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-lime"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: label ? 0 : 1 }}
      />
    </div>
  );
}
