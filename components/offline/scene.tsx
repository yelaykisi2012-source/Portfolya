"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/content";

const CLIP_W = 1920;
const CLIP_H = 1080;
const SCREEN = { x: 806, y: 505, w: 271, h: 219 };
const DOT_START = { x: 945, y: 594 };

const CLIP_1080 = "/videos/offline/scene-1080.mp4";
const CLIP_720 = "/videos/offline/scene-720.mp4";
const POSTER = "/videos/offline/poster.jpg";

const COLUMNS = [
  {
    title: "Platform",
    links: [
      { label: "Manifesto", href: "/" },
      { label: "How it works", href: "/cv" },
      { label: "Pricing", href: "/#contact" },
      { label: "FAQ", href: "/cv" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "About", href: "/#about" },
      { label: "Careers", href: `mailto:${site.email}?subject=Developer%20role` },
      { label: "Privacy Policy", href: "/cv" },
      { label: "Cookie Policy", href: "/cv" },
    ],
  },
  {
    title: "Social Media",
    links: [
      { label: "LinkedIn", href: site.links.linkedin },
      { label: "GitHub", href: site.links.github },
      { label: "Telegram", href: site.links.telegram },
    ],
  },
];

const STARS = Array.from({ length: 22 }, (_, index) => {
  const seed = (index * 9301 + 49297) % 233280;
  const rand = seed / 233280;
  const rand2 = ((index * 4523 + 7919) % 233280) / 233280;
  return { x: rand, y: rand2 * 0.44, size: 1.2 + rand2 * 2.2, phase: rand * Math.PI * 2 };
});

type Mode = "idle" | "off" | "on";

export function OfflineScene() {
  const sceneRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const powerRef = useRef<HTMLButtonElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const skyRef = useRef<HTMLCanvasElement>(null);
  const modeRef = useRef<Mode>("idle");
  const dotSent = useRef(false);
  const busy = useRef(false);

  const [offline, setOffline] = useState(false);
  const [ready, setReady] = useState(false);
  const [entered, setEntered] = useState(false);

  /* Load the clip, play the switch-on and hold on the colour bars. */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReady(true);
      return;
    }

    video.src = window.innerWidth <= 900 ? CLIP_720 : CLIP_1080;
    const startIdle = () => {
      video.currentTime = 0.6;
      video.play().catch(() => undefined);
      modeRef.current = "on";
      busy.current = true;
      setReady(true);
    };
    video.addEventListener("loadedmetadata", startIdle, { once: true });
    video.load();

    return () => video.removeEventListener("loadedmetadata", startIdle);
  }, []);

  /* Entrance: the footer fills the screen, so the text rises on arrival. */
  useEffect(() => {
    const id = window.setTimeout(() => setEntered(true), 120);
    return () => window.clearTimeout(id);
  }, []);

  const lightPowerO = () => {
    const button = powerRef.current;
    if (!button) return;
    button.classList.remove("is-lit");
    void button.offsetWidth;
    button.classList.add("is-lit");
  };

  const flyDot = () => {
    const video = videoRef.current;
    const dot = dotRef.current;
    const power = powerRef.current;
    if (!video || !dot || !power) return;

    const rect = video.getBoundingClientRect();
    const scale = Math.max(rect.width / CLIP_W, rect.height / CLIP_H);
    const offsetX = rect.left + (rect.width - CLIP_W * scale) / 2;
    const offsetY = rect.top + rect.height - CLIP_H * scale;

    const start = {
      x: offsetX + DOT_START.x * scale,
      y: offsetY + DOT_START.y * scale,
    };
    const targetRect = power.getBoundingClientRect();
    const end = {
      x: targetRect.left + targetRect.width / 2,
      y: targetRect.top + targetRect.height / 2,
    };
    const control = {
      x: Math.min(start.x, end.x) - 140,
      y: Math.min(start.y, end.y) - 190,
    };

    dot.style.opacity = "1";
    const duration = 780;
    const started = performance.now();

    const step = (now: number) => {
      const raw = Math.min(1, (now - started) / duration);
      const t = raw < 0.5 ? 4 * raw ** 3 : 1 - (-2 * raw + 2) ** 3 / 2;
      const x = (1 - t) ** 2 * start.x + 2 * (1 - t) * t * control.x + t ** 2 * end.x;
      const y = (1 - t) ** 2 * start.y + 2 * (1 - t) * t * control.y + t ** 2 * end.y;
      const bloom = 1 + Math.sin(t * Math.PI) * 0.65;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${bloom})`;

      if (raw < 1) {
        requestAnimationFrame(step);
      } else {
        dot.style.opacity = "0";
        lightPowerO();
      }
    };
    requestAnimationFrame(step);
  };

  const onTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;

    if (modeRef.current === "on" && video.currentTime >= 2.3) {
      video.pause();
      modeRef.current = "idle";
      busy.current = false;
    }

    if (modeRef.current === "off") {
      if (!dotSent.current && video.currentTime >= 4.66) {
        dotSent.current = true;
        flyDot();
      }
      if (video.ended) {
        modeRef.current = "idle";
        busy.current = false;
        setOffline(true);
      }
    }
  };

  const toggle = () => {
    const video = videoRef.current;
    if (!video || busy.current) return;

    if (!offline) {
      /* Online → offline: dusk, night, CRT collapse. */
      busy.current = true;
      dotSent.current = false;
      modeRef.current = "off";
      video.currentTime = 2.3;
      video.play().catch(() => undefined);
    } else {
      /* Offline → online: cut back and replay the switch-on. */
      busy.current = true;
      modeRef.current = "on";
      setOffline(false);
      powerRef.current?.classList.remove("is-lit");
      video.currentTime = 0.6;
      video.play().catch(() => undefined);
    }
  };

  /* Canvas: scanline on the glass and star glints in the sky. */
  useEffect(() => {
    const canvas = canvasRef.current;
    const sky = skyRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    const skyCtx = sky?.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    const draw = (now: number) => {
      const scene = sceneRef.current;
      if (!scene) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = scene.clientWidth;
      const height = scene.clientHeight;

      if (canvas.width !== Math.round(width * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const videoRect = video.getBoundingClientRect();
      const sceneRect = scene.getBoundingClientRect();
      const scale = Math.max(videoRect.width / CLIP_W, videoRect.height / CLIP_H);
      const offsetX = videoRect.left - sceneRect.left + (videoRect.width - CLIP_W * scale) / 2;
      const offsetY = videoRect.top - sceneRect.top + videoRect.height - CLIP_H * scale;

      if (width > 760 && video.readyState >= 2) {
        const sx = offsetX + SCREEN.x * scale;
        const sy = offsetY + SCREEN.y * scale;
        const sw = SCREEN.w * scale;
        const sh = SCREEN.h * scale;

        /* Scanline, clipped to the glass. */
        const sweep = ((now / 1800) % 1) * 1.2 - 0.1;
        const lineY = sy + sh * sweep;
        const flicker = 0.085 + Math.sin(now / 90) * 0.015;
        const gradient = ctx.createLinearGradient(0, lineY - 26, 0, lineY + 26);
        gradient.addColorStop(0, "rgba(255,255,255,0)");
        gradient.addColorStop(0.5, `rgba(255,255,255,${flicker})`);
        gradient.addColorStop(1, "rgba(255,255,255,0)");

        ctx.save();
        ctx.beginPath();
        ctx.rect(sx, sy, sw, sh);
        ctx.clip();
        ctx.fillStyle = gradient;
        ctx.fillRect(sx, lineY - 26, sw, 52);
        ctx.restore();

        /* Glints in the sky. */
        const progress = Math.max(0, Math.min(1, (video.currentTime - 2.7) / 1.7));
        const count = Math.round(10 + progress * 12);
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        for (let i = 0; i < count; i += 1) {
          const star = STARS[i];
          const x = offsetX + star.x * CLIP_W * scale;
          const y = offsetY + star.y * CLIP_H * scale;
          const twinkle = 0.45 + 0.55 * Math.abs(Math.sin(now / 900 + star.phase));
          const size = star.size * scale * 1.4;
          ctx.globalAlpha = twinkle * 0.9;
          ctx.fillStyle = "rgba(255,255,255,0.95)";
          ctx.beginPath();
          ctx.moveTo(x, y - size * 2.4);
          ctx.lineTo(x + size * 0.42, y - size * 0.42);
          ctx.lineTo(x + size * 2.4, y);
          ctx.lineTo(x + size * 0.42, y + size * 0.42);
          ctx.lineTo(x, y + size * 2.4);
          ctx.lineTo(x - size * 0.42, y + size * 0.42);
          ctx.lineTo(x - size * 2.4, y);
          ctx.lineTo(x - size * 0.42, y - size * 0.42);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      /* Phone: paint the clip's top rows, blurred and stretched, as the sky. */
      if (width <= 760 && sky && skyCtx && video.readyState >= 2) {
        const skyHeight = Math.round(height);
        const skyWidth = Math.round(width);
        if (sky.width !== skyWidth) {
          sky.width = skyWidth;
          sky.height = skyHeight;
        }
        skyCtx.clearRect(0, 0, skyWidth, skyHeight);
        try {
          if (video.videoWidth > 0 && video.videoHeight > 0) {
            skyCtx.drawImage(
              video,
              0,
              0,
              video.videoWidth,
              video.videoHeight * 0.42,
              0,
              0,
              skyWidth,
              skyHeight,
            );
          }
        } catch {
          /* A cross-origin clip can taint the canvas; the video still shows. */
        }
      }

      frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <main ref={sceneRef} className={`off-scene${ready ? " is-ready" : ""}${entered ? " is-in" : ""}`}>
      <canvas ref={skyRef} className="off-sky" aria-hidden="true" />

      <video
        ref={videoRef}
        className="off-video"
        poster={POSTER}
        muted
        playsInline
        preload="auto"
        onTimeUpdate={onTimeUpdate}
        onEnded={() => {
          if (modeRef.current === "off") {
            modeRef.current = "idle";
            busy.current = false;
            setOffline(true);
          }
        }}
        aria-hidden="true"
      />

      <div className="off-tint" aria-hidden="true" />
      <canvas ref={canvasRef} className="off-canvas" aria-hidden="true" />

      <div className="off-grid">
        <div className="off-brand off-rise" style={{ transitionDelay: "0ms" }}>
          <h1 className="off-wordmark">
            <button
              ref={powerRef}
              type="button"
              className="off-power"
              aria-pressed={offline}
              aria-label={offline ? "Bring the scene back online" : "Take the scene offline"}
              onClick={toggle}
            >
              <span aria-hidden="true">offl</span>
              <span className="off-o" aria-hidden="true">
                <svg className="off-power-o" viewBox="0 0 50 62" fill="none">
                  <path
                    d="M14.2 22.6A19 19 0 1 0 35.8 22.6"
                    stroke="currentColor"
                    strokeWidth="4.6"
                    strokeLinecap="round"
                  />
                  <path d="M25 6.5V33" stroke="currentColor" strokeWidth="4.6" strokeLinecap="round" />
                </svg>
                <span className="off-halo" />
              </span>
              <span aria-hidden="true">ine</span>
            </button>
          </h1>

          <p className="off-tagline">
            Everything you need to know before you finally log off.
          </p>
          <p className="off-copy">© 2026 OFFLINE, Inc. All rights reserved.</p>
        </div>

        {COLUMNS.map((column, columnIndex) => (
          <nav
            key={column.title}
            className="off-col off-rise"
            style={{ transitionDelay: `${(columnIndex + 1) * 60}ms` }}
            aria-label={column.title}
          >
            <h2>{column.title}</h2>
            <ul>
              {column.links.map((link) => {
                const external = /^https?:\/\//.test(link.href) || link.href.startsWith("mailto:");
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="off-link"
                      {...(external
                        ? { target: "_blank", rel: "noreferrer noopener" }
                        : {})}
                    >
                      <span>{link.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        ))}
      </div>

      <div ref={dotRef} className="off-dot" aria-hidden="true">
        <span />
      </div>
    </main>
  );
}
