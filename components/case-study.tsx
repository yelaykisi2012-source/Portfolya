"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/locale";
import { ArrowUpRight } from "./icons";
import { MaskReveal, Reveal } from "./motion";

export function CaseStudy({ slug }: { slug: string }) {
  const { c } = useLocale();
  const projects = c.work.projects;
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  if (!project) return null;

  const next = projects[(index + 1) % projects.length];
  const labels = c.work;

  return (
    <main id="main" className="relative overflow-hidden pb-16 pt-28 sm:pt-32">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_at_20%_0%,rgba(214,255,63,0.09),transparent_62%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 grid-veil mask-radial opacity-30" />

      <div className="shell">
        <a
          href="/#work"
          className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-bone-faint transition-colors hover:text-bone"
        >
          <ArrowUpRight className="-rotate-[135deg]" />
          {labels.allWork}
        </a>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-lime/80">
                {labels.caseStudy} — {project.index}
              </p>
            </Reveal>
            <MaskReveal delay={0.05}>
              <h1 className="mt-4 font-display text-[clamp(2.6rem,6vw,4.6rem)] font-medium leading-[0.98] tracking-[-0.04em] text-bone">
                {project.title}
              </h1>
            </MaskReveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-[54ch] text-[15px] leading-relaxed text-bone-dim">
                {project.study.summary}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer noopener"
                    data-cursor={labels.visitSite}
                    className="group inline-flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-[12.5px] font-medium text-ink"
                  >
                    {labels.visitSite}
                    <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ) : null}
                <a
                  href={project.source}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-[12.5px] text-bone-dim transition-colors hover:border-white/30 hover:text-bone"
                >
                  {labels.sourceCode}
                  <ArrowUpRight className="opacity-60 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-4">
            <dl className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {project.study.facts.map((fact) => (
                <div key={fact.label} className="flex items-baseline justify-between gap-4 py-3.5">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-bone-faint">
                    {fact.label}
                  </dt>
                  <dd className="text-right text-[12.5px] text-bone">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 overflow-hidden rounded-[26px] border border-white/[0.09] bg-ink-card"
        >
          <div className="relative aspect-[16/9]">
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              priority
              sizes="(max-width: 1280px) 92vw, 1200px"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
            {/concept|konsept/i.test(project.category) ? (
              <span className="absolute left-4 top-4 z-10 rounded-full border border-white/25 bg-ink/75 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-bone backdrop-blur">
                {labels.concept}
              </span>
            ) : null}
          </div>
        </motion.div>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <p className="eyebrow">{labels.overview}</p>
            <div className="mt-6 space-y-9">
              {project.study.sections.map((section, sectionIndex) => (
                <Reveal key={section.title} delay={sectionIndex * 0.05}>
                  <div className="grid gap-3 sm:grid-cols-[auto_1fr] sm:gap-6">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-lime/70 sm:pt-1.5">
                      0{sectionIndex + 1}
                    </span>
                    <div>
                      <h2 className="font-display text-lg font-medium tracking-tight text-bone sm:text-xl">
                        {section.title}
                      </h2>
                      <p className="mt-2 max-w-[62ch] text-[14px] leading-[1.8] text-bone-dim">
                        {section.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 lg:sticky lg:top-28">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-bone-faint">
                {labels.highlights}
              </p>
              <ul className="mt-4 space-y-3">
                {project.study.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[13px] text-bone">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-white/[0.07] pt-5">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-bone-faint">
                  {labels.links}
                </p>
                <div className="mt-3 flex flex-col gap-2.5">
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group inline-flex items-center gap-2 text-[12.5px] text-bone-dim transition-colors hover:text-lime"
                    >
                      {labels.visitSite}
                      <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : null}
                  <a
                    href={project.source}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex items-center gap-2 text-[12.5px] text-bone-dim transition-colors hover:text-lime"
                  >
                    {labels.sourceCode}
                    <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <Reveal className="mt-16 sm:mt-20">
          <Link
            href={`/work/${next.slug}`}
            className="group flex flex-col gap-4 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-bone-faint">
                {labels.nextProject} — {next.index}
              </p>
              <p className="mt-2 font-display text-[clamp(1.8rem,4vw,3rem)] font-medium tracking-tight text-bone transition-colors duration-300 group-hover:text-lime">
                {next.title}
              </p>
            </div>
            <span className="grid h-12 w-12 place-items-center rounded-full border border-white/15 text-bone-dim transition-all duration-300 group-hover:border-lime group-hover:text-lime">
              <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
        </Reveal>
      </div>
    </main>
  );
}
