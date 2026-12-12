"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/lib/content";
import { LanguageToggle, useLocale } from "@/lib/locale";
import { ArrowRight } from "./icons";
import "./intro.css";

type Phase = "idle" | "open" | "zoom" | "done";

export function Intro() {
  const { c, locale } = useLocale();
  const [mounted, setMounted] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [phase, setPhase] = useState<Phase>("idle");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    setMounted(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem("intro-seen") === "1";
    } catch {
      seen = false;
    }
    if (reduce || seen) {
      setHidden(true);
      return;
    }
    setHidden(false);
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let time = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const stars = Array.from({ length: 170 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.3 + 0.3,
      phase: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 1.1,
    }));

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      time += 0.016;
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        const twinkle = reduce ? 0.8 : 0.5 + 0.5 * Math.sin(time * star.speed + star.phase);
        ctx.globalAlpha = twinkle * 0.9;
        ctx.fillStyle = "#e9f5cf";
        ctx.beginPath();
        ctx.arc(star.x * width, star.y * height, star.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [hidden]);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem("intro-seen", "1");
    } catch {
      /* ignore */
    }
    setPhase("done");
    document.body.style.overflow = "";
    timers.current.push(window.setTimeout(() => setHidden(true), 750));
  }, []);

  const enter = () => {
    if (phase !== "idle") return;
    setPhase("open");
    timers.current.push(window.setTimeout(() => setPhase("zoom"), 1050));
    timers.current.push(window.setTimeout(finish, 1850));
  };

  useEffect(
    () => () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
    },
    [],
  );

  if (!mounted || hidden) return null;

  return (
    <div
      className={`intro ${phase !== "idle" ? "is-open" : ""} ${
        phase === "zoom" ? "is-zoom" : ""
      } ${phase === "done" ? "is-done" : ""}`}
      role="dialog"
      aria-label={c.intro.hint}
    >
      <canvas ref={canvasRef} className="intro-stars" aria-hidden />

      <div className="intro-scene">
        <Image
          src="/images/intro-island.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="intro-island"
        />
        <div className="intro-vignette" aria-hidden />
        <div className="intro-glow" aria-hidden />

        <div className="intro-laptop-wrap">
          <div className="intro-laptop">
            <div className="intro-lid">
              <div className="intro-screen">
                <div className="flex h-full">
                  <div className="relative w-[38%] shrink-0 overflow-hidden">
                    <Image
                      src={site.photo}
                      alt=""
                      fill
                      sizes="140px"
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col justify-center gap-[4%] p-[6%]">
                    <span className="font-mono text-[0.5em] uppercase tracking-[0.2em] text-lime">
                      {c.intro.label}
                    </span>
                    <span className="font-display text-[1.05em] font-medium leading-none text-bone">
                      {site.name}
                    </span>
                    <span className="font-mono text-[0.45em] uppercase tracking-[0.14em] text-bone-dim">
                      {site.role[locale]}
                    </span>
                    <span className="mt-[5%] inline-flex w-fit items-center gap-[0.3em] rounded-full bg-lime px-[7%] py-[3%] text-[0.45em] font-medium text-ink">
                      {c.hero.ctaWork}
                      <ArrowRight className="h-[0.9em] w-[0.9em]" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="intro-base">
              <div className="intro-keys" aria-hidden>
                {Array.from({ length: 48 }).map((_, index) => (
                  <span key={index} />
                ))}
              </div>
              <div className="intro-trackpad" aria-hidden />
            </div>
          </div>
        </div>
      </div>

      <div className="intro-top">
        <span className="intro-wordmark">{site.name}</span>
        <span className="intro-dot" aria-hidden />
      </div>

      <div className="intro-bottom">
        <button type="button" onClick={enter} className="intro-enter">
          {c.intro.enter}
          <ArrowRight />
        </button>
        <LanguageToggle />
        <p className="intro-hint">{c.intro.hint}</p>
      </div>

      <button type="button" onClick={finish} className="intro-skip">
        {c.intro.skip}
      </button>
    </div>
  );
}
