"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { site, type Content } from "@/lib/content";
import { useLocale } from "@/lib/locale";
import { ArrowUpRight } from "./icons";
import { MaskReveal, Reveal } from "./motion";
import { SectionLabel } from "./section-label";
import { Tilt } from "./tilt";

type Project = Content["work"]["projects"][number];

function ProjectLinks({ project, align = "start" }: { project: Project; align?: "start" | "end" }) {
  const { c } = useLocale();
  const labels = c.work.buttons;

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${align === "end" ? "sm:justify-end" : ""}`}>
      {project.demo ? (
        <a
          href={project.demo}
          target="_blank"
          rel="noreferrer noopener"
          data-cursor={labels.demo}
          className="group/btn inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2.5 text-[12px] font-medium text-ink transition-transform duration-300 hover:scale-[1.03]"
        >
          {labels.demo}
          <ArrowUpRight className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
        </a>
      ) : null}
      <a
        href={project.source}
        target="_blank"
        rel="noreferrer noopener"
        data-cursor={labels.source}
        className="group/btn inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[12px] font-medium text-bone-dim transition-colors duration-300 hover:border-white/30 hover:text-bone"
      >
        {labels.source}
        <ArrowUpRight className="opacity-60 transition-all duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 group-hover/btn:opacity-100" />
      </a>
    </div>
  );
}

function CaseLink({ slug, label }: { slug: string; label: string }) {
  return (
    <Link
      href={`/work/${slug}`}
      className="group/case mt-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-lime/90 transition-colors hover:text-lime"
    >
      {label}
      <ArrowUpRight className="transition-transform duration-300 group-hover/case:translate-x-0.5 group-hover/case:-translate-y-0.5" />
    </Link>
  );
}

function Stack({ stack }: { stack: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {stack.map((item) => (
        <li
          key={item}
          className="rounded-full border border-white/[0.09] px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.08em] text-bone-dim"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function ProjectFrame({
  project,
  ratio,
  liveLabel,
  conceptLabel,
  openLabel,
}: {
  project: Project;
  ratio: string;
  liveLabel: string;
  conceptLabel: string;
  openLabel: string;
}) {
  const isConcept = /concept|konsept/i.test(project.category);
  const href = project.demo || project.source;
  const external = href.startsWith("http");
  const frameRef = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <a
      ref={frameRef}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer noopener" : undefined}
      data-cursor={openLabel}
      aria-label={`${project.title} — ${openLabel}`}
      className="group/frame relative block overflow-hidden rounded-[28px] border border-white/[0.09] bg-ink-card"
    >
      <div className={`relative overflow-hidden ${ratio}`}>
        <motion.div
          style={reduce ? undefined : { y: imageY }}
          className="absolute inset-[-6%]"
        >
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1100px"
            className="object-cover transition-transform duration-[1.2s] ease-premium group-hover/frame:scale-[1.045]"
          />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/5 to-transparent opacity-80" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/frame:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(214,255,63,0.18), transparent 62%)",
          }}
        />
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/frame:opacity-100">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(214,255,63,0.16),transparent_60%)]" />
          <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-lime px-3.5 py-2 text-[11px] font-medium text-ink">
            {openLabel}
            <ArrowUpRight />
          </span>
        </div>

        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="rounded-full border border-white/15 bg-ink/60 px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] text-bone backdrop-blur">
            {project.index}
          </span>
          {isConcept ? (
            <span className="rounded-full border border-white/20 bg-ink/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-bone backdrop-blur">
              {conceptLabel}
            </span>
          ) : null}
          {project.demo ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-lime/25 bg-lime/[0.12] px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-lime backdrop-blur">
              <span className="h-1 w-1 rounded-full bg-lime" />
              {liveLabel}
            </span>
          ) : null}
        </div>
      </div>
    </a>
  );
}

export function Projects() {
  const { c } = useLocale();
  const w = c.work;
  const [featured, ...rest] = w.projects;

  return (
    <section id="work" className="relative border-t border-white/[0.06] bg-ink-soft/40 py-24 sm:py-28 lg:py-36">
      <div className="shell">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal>
              <SectionLabel index="04">{w.label}</SectionLabel>
            </Reveal>
            <MaskReveal delay={0.06}>
              <h2 className="mt-6 font-display text-[clamp(2.1rem,4.6vw,3.7rem)] font-medium leading-[1.02] tracking-[-0.035em] text-bone">
                {w.title} <span className="font-serif italic text-lime/90">{w.accent}</span>
              </h2>
            </MaskReveal>
          </div>
          <Reveal delay={0.1}>
            <div className="flex items-center gap-3 sm:pb-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone-faint">
                {w.counter}
              </span>
              <span className="h-px w-10 bg-white/15" />
              <span className="font-mono text-[10px] text-lime">{featured.index}–0{w.projects.length}</span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <p className="mt-4 max-w-[62ch] text-[13px] leading-relaxed text-bone-faint">{w.note}</p>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-8 flex flex-wrap items-center gap-2 border-y border-white/[0.07] py-3">
            <span className="rounded-full bg-lime px-3.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-ink">
              {w.allWork}
            </span>
            {w.projects.map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="rounded-full border border-white/10 px-3.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-bone-dim transition-colors hover:border-lime/40 hover:text-lime"
              >
                {project.title}
              </Link>
            ))}
          </div>
        </Reveal>

        {/* featured project */}
        <Reveal delay={0.08} className="mt-12">
          <article>
            <Tilt max={3}>
              <ProjectFrame
                project={featured}
                ratio="aspect-[16/10] sm:aspect-[16/8]"
                liveLabel={w.live}
                conceptLabel={w.concept}
                openLabel={w.buttons.open}
              />
            </Tilt>
            <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-lime/80">
                  {featured.category}
                </p>
                <Link href={`/work/${featured.slug}`} className="group/title inline-block">
                  <h3 className="mt-3 font-display text-[clamp(1.7rem,3vw,2.6rem)] font-medium leading-tight tracking-[-0.03em] text-bone transition-colors duration-300 group-hover/title:text-lime">
                    {featured.title}
                  </h3>
                </Link>
                <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-bone-dim">
                  {featured.description}
                </p>
                <CaseLink slug={featured.slug} label={w.caseStudy} />
              </div>
              <div className="flex flex-col gap-5 lg:col-span-5 lg:items-end">
                <Stack stack={featured.stack} />
                <ProjectLinks project={featured} align="end" />
              </div>
            </div>
          </article>
        </Reveal>

        {/* two supporting projects, staggered */}
        <div className="mt-16 grid gap-14 sm:mt-20 lg:grid-cols-2 lg:gap-10">
          {rest.map((project, index) => (
            <Reveal
              key={project.index}
              delay={0.05 * index}
              className={index === 1 ? "lg:mt-24" : ""}
            >
              <article>
                <Tilt max={4}>
                  <ProjectFrame
                    project={project}
                    ratio="aspect-[16/11]"
                    liveLabel={w.live}
                    conceptLabel={w.concept}
                    openLabel={w.buttons.open}
                  />
                </Tilt>
                <div className="mt-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-lime/70">
                        {project.category}
                      </p>
                      <Link href={`/work/${project.slug}`} className="group/title inline-block">
                        <h3 className="mt-2 font-display text-xl font-medium tracking-tight text-bone transition-colors duration-300 group-hover/title:text-lime sm:text-2xl">
                          {project.title}
                        </h3>
                      </Link>
                    </div>
                    <span className="mt-1 shrink-0 font-mono text-[10px] text-bone-faint">
                      {project.index}
                    </span>
                  </div>
                  <p className="mt-3 max-w-[52ch] text-[13.5px] leading-relaxed text-bone-dim">
                    {project.description}
                  </p>
                  <CaseLink slug={project.slug} label={w.caseStudy} />
                  <div className="mt-5">
                    <Stack stack={project.stack} />
                  </div>
                  <div className="mt-5">
                    <ProjectLinks project={project} />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08} className="mt-14 flex justify-center">
          <a
            href={site.links.github}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-[12.5px] text-bone-dim transition-colors duration-300 hover:border-lime/40 hover:text-lime"
          >
            {w.moreOnGithub}
            <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
