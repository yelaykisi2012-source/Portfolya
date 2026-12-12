"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/lib/content";
import { LanguageToggle, useLocale } from "@/lib/locale";
import { ArrowRight } from "./icons";
import "./intro.css";

type Phase = "idle" | "open" | "zoom" | "done";

const MOTES = Array.from({ length: 18 }, (_, index) => ({
  left: (index * 37 + 11) % 100,
  top: 26 + ((index * 53) % 58),
  size: 1 + (index % 3),
  delay: -(index * 0.9),
  duration: 9 + (index % 5) * 2,
}));

export function Intro() {
  const { c, locale } = useLocale();
  const [mounted, setMounted] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [phase, setPhase] = useState<Phase>("idle");
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timers = useRef<number[]>([]);
  const started = useRef(false);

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

  /* Pointer parallax: the island and laptop lean with the mouse. */
  useEffect(() => {
    if (hidden) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = rootRef.current;
    if (!root) return;

    let raf = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const mx = (event.clientX / window.innerWidth - 0.5) * 2;
        const my = (event.clientY / window.innerHeight - 0.5) * 2;
        root.style.setProperty("--mx", mx.toFixed(3));
        root.style.setProperty("--my", my.toFixed(3));
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [hidden]);

  /* Starfield: two depths, slow drift and a soft twinkle. */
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

    const stars = Array.from({ length: 190 }, (_, index) => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.3 + 0.25,
      phase: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 1.1,
      depth: index % 3 === 0 ? 1 : index % 3 === 1 ? 0.55 : 0.25,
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
      const mx = Number(rootRef.current?.style.getPropertyValue("--mx") || 0);
      const my = Number(rootRef.current?.style.getPropertyValue("--my") || 0);
      for (const star of stars) {
        const twinkle = reduce ? 0.8 : 0.45 + 0.55 * Math.sin(time * star.speed + star.phase);
        ctx.globalAlpha = twinkle * 0.9;
        ctx.fillStyle = star.depth > 0.6 ? "#e9f5cf" : "#b9c9a6";
        const x = star.x * width - mx * 8 * star.depth;
        const y = star.y * height - my * 6 * star.depth;
        ctx.beginPath();
        ctx.arc(x, y, star.r * (0.7 + star.depth * 0.4), 0, Math.PI * 2);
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
    window.dispatchEvent(new Event("cursor-reset"));
    timers.current.push(window.setTimeout(() => setHidden(true), 750));
  }, []);

  const enter = useCallback(() => {
    if (started.current) return;
    started.current = true;
    setPhase("open");
    timers.current.push(window.setTimeout(() => setPhase("zoom"), 2000));
    timers.current.push(window.setTimeout(finish, 2700));
  }, [finish]);

  useEffect(() => {
    if (hidden) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        enter();
      }
      if (event.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [enter, finish, hidden]);

  useEffect(
    () => () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
    },
    [],
  );

  if (!mounted || hidden) return null;

  return (
    <div
      ref={rootRef}
      className={`intro ${phase !== "idle" ? "is-open" : ""} ${
        phase === "zoom" ? "is-zoom" : ""
      } ${phase === "done" ? "is-done" : ""}`}
      role="dialog"
      aria-label={c.intro.hint}
    >
      <canvas ref={canvasRef} className="intro-stars" aria-hidden />
      <div className="intro-grain noise" aria-hidden />

      <div className="intro-parallax">
        <div className="intro-drift">
          <div className="intro-scene">
          <Image
            src="/images/intro-island.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="intro-island"
          />
          <div className="intro-sheen" aria-hidden />
          <div className="intro-vignette" aria-hidden />
          <div className="intro-glow" aria-hidden />

          <div className="intro-dust" aria-hidden>
            {MOTES.map((mote, index) => (
              <span
                key={index}
                className="intro-mote"
                style={{
                  left: `${mote.left}%`,
                  top: `${mote.top}%`,
                  width: `${mote.size}px`,
                  height: `${mote.size}px`,
                  animationDelay: `${mote.delay}s`,
                  animationDuration: `${mote.duration}s`,
                }}
              />
            ))}
          </div>

          <div className="intro-laptop-wrap">
            <div className="intro-laptop">
              <div className="intro-lid">
                <div className="intro-screen">
                  <div className="intro-screen-content">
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

                  <div className="intro-boot" aria-hidden>
                    <span className="intro-boot-logo">{site.initials}</span>
                    <span className="intro-boot-name">PORTFOLIO.SYS</span>
                    <span className="intro-boot-bar">
                      <span />
                    </span>
                    <span className="intro-boot-note">loading experience</span>
                  </div>

                  <div className="intro-scan" aria-hidden />
                </div>
              </div>

              <div className="intro-spill" aria-hidden />

              <div className="intro-base">
                <span className="intro-lid-logo" aria-hidden />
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
        </div>
      </div>

      <div className="intro-corners" aria-hidden>
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="intro-top">
        <span className="intro-wordmark">
          {site.name.split("").map((letter, index) => (
            <span
              key={`${letter}-${index}`}
              className="intro-letter"
              style={{ animationDelay: `${0.62 + index * 0.032}s` }}
            >
              {letter === " " ? "\u00A0" : letter}
            </span>
          ))}
        </span>
        <span className="intro-dot" aria-hidden />
      </div>

      <div className="intro-bottom">
        <button
          type="button"
          onClick={enter}
          className="intro-enter"
        >
          <span className="intro-enter-ring" aria-hidden />
          {c.intro.enter}
          <ArrowRight />
        </button>
        <LanguageToggle />
        <p className="intro-hint">{c.intro.hint}</p>
      </div>

      <span className="intro-meta intro-meta-left">{c.intro.label}</span>
      <span className="intro-meta intro-meta-right">01 / 05</span>

      <button
        type="button"
        onClick={finish}
        className="intro-skip"
        aria-label={c.intro.skip}
      >
        <span className="hidden sm:inline">{c.intro.skip}</span>
        <span className="text-base leading-none sm:hidden" aria-hidden>
          ×
        </span>
      </button>

      <div className="intro-flash" aria-hidden />
    </div>
  );
}
