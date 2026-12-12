"use client";

import Link from "next/link";
import { navLinks, site } from "@/lib/content";
import { useSectionHref } from "@/lib/links";
import { useLocale } from "@/lib/locale";
import { ArrowUp } from "./icons";

export function Footer() {
  const { c, locale } = useLocale();
  const sectionHref = useSectionHref();
  const f = c.footer;
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden pt-20 sm:pt-24">
      <div className="shell">
        <div className="hairline" />

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <a href={sectionHref("#top")} className="group inline-flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-lime font-display text-[11px] font-semibold text-ink transition-transform duration-500 group-hover:rotate-[-8deg]">
                {site.initials}
              </span>
              <span className="font-display text-sm font-medium tracking-tight text-bone">
                {site.name}
              </span>
            </a>
            <p className="mt-4 max-w-[32ch] text-[12.5px] leading-relaxed text-bone-faint">
              {f.blurb}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-5 inline-block text-[12.5px] text-bone-dim transition-colors hover:text-lime"
            >
              {site.email}
            </a>
          </div>

          <nav aria-label="Footer">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-bone-faint">{f.sections}</p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={sectionHref(link.href)}
                    className="text-[12.5px] text-bone-dim transition-colors hover:text-bone"
                  >
                    {c.nav[link.label]}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/cv"
                  className="text-[12.5px] text-bone-dim transition-colors hover:text-bone"
                >
                  CV
                </Link>
              </li>
              <li>
                <Link
                  href="/offline"
                  className="text-[12.5px] text-bone-dim transition-colors hover:text-bone"
                >
                  Offline demo
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    try {
                      sessionStorage.removeItem("intro-seen");
                    } catch {
                      /* ignore */
                    }
                    window.location.href = "/";
                  }}
                  className="text-[12.5px] text-bone-dim transition-colors hover:text-bone"
                >
                  {f.replay}
                </button>
              </li>
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-bone-faint">{f.elsewhere}</p>
            <ul className="mt-4 space-y-2.5">
              {[
                { label: "GitHub", href: site.links.github },
                { label: "LinkedIn", href: site.links.linkedin },
                { label: "Telegram", href: site.links.telegram },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 text-[12.5px] text-bone-dim transition-colors hover:text-bone"
                  >
                    {link.label}
                    <ArrowUp className="rotate-45 opacity-50" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative select-none pb-6 pt-4">
          <p
            aria-hidden
            className="whitespace-nowrap font-display text-[clamp(2.2rem,11.5vw,10rem)] font-semibold leading-[0.8] tracking-tightest text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.10)]"
          >
            {site.name.toUpperCase()}
          </p>
          <div className="pointer-events-none absolute inset-x-0 bottom-6 h-1/2 bg-gradient-to-t from-ink to-transparent" />
        </div>

        <div className="flex flex-col gap-4 border-t border-white/[0.07] py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-bone-faint">
            © {year} {site.name}. {f.rights}
          </p>
          <div className="flex items-center gap-5">
            <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-bone-faint">
              {f.builtWith}
            </span>
            <a
              href={sectionHref("#top")}
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-bone-dim transition-colors hover:border-lime/40 hover:text-lime"
            >
              {f.backToTop}
              <ArrowUp className="transition-transform duration-300 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
