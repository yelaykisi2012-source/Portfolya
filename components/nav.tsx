"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/content";
import { useSectionHref } from "@/lib/links";
import { LanguageToggle, useLocale } from "@/lib/locale";
import { ArrowUpRight } from "./icons";
import { EASE, Magnetic } from "./motion";

export function Nav() {
  const { c } = useLocale();
  const sectionHref = useSectionHref();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((node): node is HTMLElement => Boolean(node));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[95] focus:rounded-full focus:bg-lime focus:px-5 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
      >
        {c.nav.skip}
      </a>

      <header className="fixed inset-x-0 top-0 z-50">
        <div className="shell">
          <div
            className={`mt-3 flex items-center justify-between rounded-full py-2 pl-3 pr-2 transition-all duration-500 sm:mt-5 sm:pl-4 ${
              scrolled
                ? "glass shadow-[0_24px_60px_-30px_rgba(0,0,0,0.95)]"
                : "border border-transparent"
            }`}
          >
            <a href={sectionHref("#top")} className="group flex items-center gap-2.5" aria-label={`${site.name} — home`}>
              <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-lime font-display text-[11px] font-semibold tracking-tight text-ink transition-transform duration-500 group-hover:rotate-[-8deg]">
                {site.initials}
              </span>
              <span className="hidden text-[13px] font-medium tracking-tight text-bone sm:block">
                {site.name}
                <span className="ml-2 font-mono text-[9px] uppercase tracking-[0.18em] text-bone-faint">
                  / dev
                </span>
              </span>
            </a>

            <nav aria-label="Primary" className="hidden items-center gap-0.5 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={sectionHref(link.href)}
                  className={`relative rounded-full px-3 py-2 text-[12.5px] transition-colors duration-300 ${
                    active === link.href ? "text-bone" : "text-bone-dim hover:text-bone"
                  }`}
                >
                  {active === link.href ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.06]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative z-10">{c.nav[link.label]}</span>
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href="/cv"
                className="hidden rounded-full px-3 py-2 text-[12.5px] text-bone-dim transition-colors duration-300 hover:text-lime md:inline-block"
              >
                CV
              </Link>
              <LanguageToggle className="hidden sm:flex" />

              <Magnetic strength={8} className="hidden md:inline-flex">
                <a
                  href={sectionHref("#contact")}
                  className="group inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-4 py-2 text-[12.5px] font-medium text-lime transition-colors duration-300 hover:bg-lime hover:text-ink"
                >
                  {c.nav.talk}
                  <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? c.nav.close : c.nav.menu}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] md:hidden"
              >
                <span className="relative block h-3 w-4">
                  <span
                    className={`absolute left-0 block h-px w-4 bg-bone transition-all duration-300 ${
                      open ? "top-1.5 rotate-45" : "top-0.5"
                    }`}
                  />
                  <span
                    className={`absolute left-0 block h-px bg-bone transition-all duration-300 ${
                      open ? "top-1.5 w-4 -rotate-45" : "top-2.5 w-3"
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink/95 backdrop-blur-xl md:hidden"
          >
            <div className="shell flex flex-1 flex-col justify-center pb-10 pt-24">
              <p className="eyebrow mb-6">{c.nav.navigation}</p>
              <nav aria-label="Mobile" className="flex flex-col">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={sectionHref(link.href)}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.06 * index, ease: EASE }}
                    className="group flex items-baseline justify-between border-b border-white/10 py-4"
                  >
                    <span className="font-display text-4xl tracking-tight text-bone group-hover:text-lime">
                      {c.nav[link.label]}
                    </span>
                    <span className="font-mono text-[10px] text-bone-faint">0{index + 1}</span>
                  </motion.a>
                ))}
              </nav>

              <div className="mt-10 flex flex-col gap-4">
                                <Link
                  href="/cv"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-fit items-center gap-2 font-display text-2xl tracking-tight text-bone transition-colors hover:text-lime"
                >
                  Curriculum Vitae
                  <ArrowUpRight />
                </Link>
                <a
                  href={`mailto:${site.email}`}
                  className="text-sm text-bone-dim"
                >
                  {site.email}
                </a>
                <a
                  href={sectionHref("#contact")}
                  onClick={() => setOpen(false)}
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-lime px-5 py-3 text-sm font-medium text-ink"
                >
                  {c.contact.cta}
                  <ArrowUpRight />
                </a>
                <div className="flex items-center justify-between">
                  <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-bone-faint">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime animate-pulse-dot" />
                    {c.hero.availability}
                  </p>
                  <LanguageToggle />
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
