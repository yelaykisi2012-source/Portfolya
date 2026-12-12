"use client";

import { site } from "@/lib/content";
import { useLocale } from "@/lib/locale";
import { ArrowUpRight, Mail } from "./icons";
import { Magnetic, MaskReveal, Reveal } from "./motion";
import { SectionLabel } from "./section-label";

export function Contact() {
  const { c } = useLocale();
  const k = c.contact;

  const socials = [
    { label: "GitHub", handle: site.handles.github, href: site.links.github },
    { label: "LinkedIn", handle: site.handles.linkedin, href: site.links.linkedin },
    { label: "Telegram", handle: site.handles.telegram, href: site.links.telegram },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] pb-24 pt-24 sm:pb-28 sm:pt-28 lg:pb-36 lg:pt-36"
    >
      <video
        aria-hidden
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="contact-video pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-70"
        src="/videos/contact-hill.mp4"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,#0E1009_0%,rgba(14,16,9,0.86)_28%,rgba(14,16,9,0.82)_62%,#0E1009_100%)]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-veil mask-radial opacity-40" />
        <div className="absolute -bottom-[45%] left-1/2 h-[60vw] w-[80vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,244,90,0.12),transparent_66%)] blur-[50px]" />
        <div className="noise absolute inset-0 opacity-[0.14] mix-blend-soft-light" />
      </div>

      <div className="shell">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Reveal>
            <SectionLabel index="06" className="justify-center">
              {k.label}
            </SectionLabel>
          </Reveal>

          <MaskReveal delay={0.06}>
            <h2 className="mt-7 font-display text-[clamp(2.2rem,5.6vw,4.4rem)] font-medium leading-[0.98] tracking-[-0.04em] text-bone">
              {k.pre}{" "}
              <span className="font-serif italic tracking-[-0.02em] text-lime">{k.accent}</span>{" "}
              {k.post}
            </h2>
          </MaskReveal>

          <Reveal delay={0.12}>
            <a
              href={`mailto:${site.email}`}
              data-cursor="Email"
              className="group mt-8 inline-flex max-w-full items-center gap-3"
            >
              <span className="truncate font-display text-[clamp(1.15rem,3.6vw,2.1rem)] font-medium tracking-tight text-lime transition-colors duration-300 group-hover:text-lime-bright">
                {site.email}
              </span>
              <ArrowUpRight className="shrink-0 text-lime/70 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-lime" />
            </a>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Magnetic strength={12}>
                <a
                  href={site.links.telegram}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-lime px-6 py-3.5 text-sm font-medium text-ink transition-transform duration-300 hover:scale-[1.02]"
                >
                  <span className="relative z-10">Telegram</span>
                  <ArrowUpRight className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span className="absolute inset-0 -translate-x-full bg-[linear-gradient(100deg,transparent,rgba(255,255,255,0.5),transparent)] transition-transform duration-700 ease-premium group-hover:translate-x-full" />
                </a>
              </Magnetic>

              <Magnetic strength={10}>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-bone backdrop-blur-sm transition-colors duration-300 hover:border-lime/40 hover:text-lime"
                >
                  <Mail />
                  {k.cta}
                </a>
              </Magnetic>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-white/[0.08] pt-6">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-2 text-[12px] text-bone-dim transition-colors hover:text-lime"
                >
                  {social.label}
                  <span className="font-mono text-[9.5px] text-bone-faint transition-colors group-hover:text-lime/70">
                    {social.handle}
                  </span>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="mt-6 text-[12px] leading-relaxed text-bone-faint">{k.basedIn}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
