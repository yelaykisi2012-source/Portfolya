"use client";

import type { SkillGroup } from "@/lib/content";
import { useLocale } from "@/lib/locale";
import { MaskReveal, Reveal } from "./motion";
import { SectionLabel } from "./section-label";
import { SkillIcon } from "./skill-icon";
import { Tilt } from "./tilt";

const spans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
];

function SkillCard({ group, index }: { group: SkillGroup; index: number }) {
  const featured = group.featured;

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 transition-colors duration-500 hover:border-lime/25 hover:bg-white/[0.035] sm:p-7 ${spans[index]}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-lime/[0.09] blur-3xl opacity-0 transition-opacity duration-700 group-hover:opacity-100"
      />

      <div className="flex items-start justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-lime transition-all duration-500 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
          <SkillIcon name={group.icon} className="h-5 w-5" />
        </span>
        <span className="font-mono text-[10px] tracking-[0.16em] text-bone-faint/70">
          0{index + 1}
        </span>
      </div>

      <h3 className="mt-6 font-display text-lg font-medium tracking-tight text-bone sm:text-xl">
        {group.title}
      </h3>
      <p className="mt-1.5 max-w-[36ch] text-[13px] leading-relaxed text-bone-dim">{group.blurb}</p>

      {featured ? (
        <div className="mt-7 overflow-hidden rounded-xl border border-white/[0.07] bg-ink/70">
          <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-3.5 py-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-lime/70" />
            <span className="ml-2 font-mono text-[9px] tracking-[0.1em] text-bone-faint">
              interface.tsx
            </span>
          </div>
          <pre className="overflow-x-auto px-4 py-4 font-mono text-[10.5px] leading-[1.9] text-bone-dim sm:text-[11.5px]">
            <code>
              <span className="text-bone-faint">const</span> interface = {"{"}
              {"\n"}  layout: <span className="text-lime">&quot;clear&quot;</span>,
              {"\n"}  detail: <span className="text-lime">&quot;intentional&quot;</span>,
              {"\n"}  speed: <span className="text-white/80">true</span>,
              {"\n"}{"}"}
            </code>
          </pre>
        </div>
      ) : null}

      <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
        {group.skills.map((skill) => (
          <li
            key={skill}
            className="rounded-full border border-white/[0.09] bg-white/[0.02] px-2.5 py-1 text-[10.5px] text-bone-dim transition-colors duration-300 group-hover:border-white/[0.16] group-hover:text-bone"
          >
            {skill}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Skills() {
  const { c } = useLocale();

  return (
    <section id="skills" className="relative border-t border-white/[0.06] py-24 sm:py-28 lg:py-36">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_at_20%_0%,rgba(214,255,63,0.06),transparent_60%)]" />

      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <SectionLabel index="03">{c.skills.label}</SectionLabel>
            </Reveal>
            <MaskReveal delay={0.06}>
              <h2 className="mt-6 max-w-[18ch] font-display text-[clamp(2.1rem,4.6vw,3.7rem)] font-medium leading-[1.02] tracking-[-0.035em] text-bone">
                {c.skills.title}
              </h2>
            </MaskReveal>
          </div>
          <Reveal delay={0.12} className="lg:max-w-[36ch] lg:pb-2">
            <p className="text-sm leading-relaxed text-bone-dim">{c.skills.lede}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
          {c.skills.groups.map((group, index) => (
            <Reveal
              key={group.title}
              delay={index * 0.05}
              className={`${spans[index]} ${index === 0 ? "sm:col-span-2" : ""}`}
            >
              <Tilt max={4} className="h-full">
                <SkillCard group={group} index={index} />
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
