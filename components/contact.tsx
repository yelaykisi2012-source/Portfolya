"use client";

import { site } from "@/lib/content";
import { useLocale } from "@/lib/locale";
import { ArrowUpRight } from "./icons";
import { Magnetic, MaskReveal, Reveal } from "./motion";
import { SectionLabel } from "./section-label";

export function Contact() {
  const { c } = useLocale();
  const k = c.contact;

  const socials = [
    { label: "GitHub", handle: site.handles.github, href: site.links.github, note: k.socialNotes.github },
    { label: "LinkedIn", handle: site.handles.linkedin, href: site.links.linkedin, note: k.socialNotes.linkedin },
    { label: "Telegram", handle: site.handles.telegram, href: site.links.telegram, note: k.socialNotes.telegram },
  ];

  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/[0.06] pb-24 pt-24 sm:pb-28 sm:pt-28 lg:pb-36 lg:pt-36">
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
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,#050506_0%,rgba(5,5,6,0.86)_28%,rgba(5,5,6,0.82)_62%,#050506_100%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-veil mask-radial opacity-40" />
        <div className="absolute -bottom-[45%] left-1/2 h-[60vw] w-[80vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(150,255,90,0.10),transparent_66%)] blur-[50px]" />
        <div className="noise absolute inset-0 opacity-[0.14] mix-blend-soft-light" />
      </div>

      <div className="shell">
        <Reveal>
          <SectionLabel index="06">{k.label}</SectionLabel>
        </Reveal>

        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <MaskReveal delay={0.06}>
              <h2 className="max-w-[18ch] font-display text-[clamp(2.3rem,6vw,4.7rem)] font-medium leading-[0.98] tracking-[-0.04em] text-bone">
                {k.pre}{" "}
                <span className="font-serif italic tracking-[-0.02em] text-lime">{k.accent}</span>{" "}
                {k.post}
              </h2>
            </MaskReveal>

            <Reveal delay={0.14}>
              <a
                href={`mailto:${site.email}`}
                data-cursor="Email"
                className="group mt-9 inline-flex max-w-full items-center gap-3 border-b border-white/20 pb-2 transition-colors duration-300 hover:border-lime sm:mt-11"
              >
                <span className="truncate font-display text-[clamp(1.1rem,3.6vw,2rem)] font-medium tracking-tight text-bone transition-colors duration-300 group-hover:text-lime">
                  {site.email}
                </span>
                <ArrowUpRight className="shrink-0 text-bone-dim transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-lime" />
              </a>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Magnetic strength={12}>
                  <a
                    href={`mailto:${site.email}`}
                    className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-lime px-6 py-3.5 text-sm font-medium text-ink transition-transform duration-300 hover:scale-[1.02]"
                  >
                    <span className="relative z-10">{k.cta}</span>
                    <span className="relative z-10 grid h-6 w-6 place-items-center rounded-full bg-ink/10 transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight />
                    </span>
                    <span className="absolute inset-0 -translate-x-full bg-[linear-gradient(100deg,transparent,rgba(255,255,255,0.5),transparent)] transition-transform duration-700 ease-premium group-hover:translate-x-full" />
                  </a>
                </Magnetic>

                <span className="inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-bone-faint">
                  <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-lime" />
                  {c.hero.availability}
                </span>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-4">
            <Reveal delay={0.12}>
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-bone-faint">
                {k.elsewhere}
              </p>
            </Reveal>
            <div className="mt-4 flex flex-col">
              {socials.map((social, index) => (
                <Reveal key={social.label} delay={0.16 + index * 0.05}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between gap-4 border-t border-white/[0.08] py-4 last:border-b"
                  >
                    <span>
                      <span className="block text-sm text-bone transition-colors duration-300 group-hover:text-lime">
                        {social.label}
                      </span>
                      <span className="mt-0.5 block font-mono text-[9.5px] tracking-[0.06em] text-bone-faint">
                        {social.handle}
                      </span>
                    </span>
                    <span className="flex items-center gap-2 text-bone-faint transition-colors duration-300 group-hover:text-lime">
                      <span className="hidden text-[9px] uppercase tracking-[0.14em] sm:inline">
                        {social.note}
                      </span>
                      <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.3}>
              <p className="mt-6 text-[12px] leading-relaxed text-bone-faint">{k.basedIn}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
