import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PrintCvButton } from "@/components/cv/print-button";
import { Footer } from "@/components/footer";
import { ArrowUpRight, Mail, MapPin } from "@/components/icons";
import { MaskReveal, Reveal } from "@/components/motion";
import { SectionLabel } from "@/components/section-label";
import { Tilt } from "@/components/tilt";
import { cv } from "@/lib/cv";

export const metadata: Metadata = {
  title: "CV",
  description:
    "Online CV of Asadbek Karimov, a full-stack developer from Sirdaryo, Uzbekistan. Skills, experience, projects and contact details.",
  alternates: { canonical: "/cv" },
  openGraph: {
    title: "Asadbek Karimov — CV",
    description:
      "Full-stack developer from Sirdaryo, Uzbekistan. React, Next.js, TypeScript, Node.js, Python and PHP.",
    url: "/cv",
    type: "profile",
  },
};

const anchors = [
  { href: "#cv-about", label: "About" },
  { href: "#cv-skills", label: "Skills" },
  { href: "#cv-experience", label: "Experience" },
  { href: "#cv-projects", label: "Projects" },
  { href: "#cv-education", label: "Education" },
  { href: "#cv-languages", label: "Languages" },
  { href: "#cv-contact", label: "Contact" },
];

function SectionHead({
  index,
  label,
  title,
  note,
}: {
  index: string;
  label: string;
  title: string;
  note?: string;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <SectionLabel index={index}>{label}</SectionLabel>
        <h2 className="mt-4 font-display text-[clamp(1.7rem,3.6vw,2.6rem)] font-medium leading-[1.05] tracking-[-0.03em] text-bone">
          {title}
        </h2>
      </div>
      {note ? (
        <p className="cv-note max-w-[36ch] text-[12.5px] leading-relaxed text-bone-faint sm:text-right">{note}</p>
      ) : null}
    </div>
  );
}

function CompleteChip() {
  return (
    <span className="rounded-full border border-dashed border-white/20 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-bone-faint">
      To complete
    </span>
  );
}

export default function CvPage() {
  return (
    <>
      <main id="main" className="cv-page relative overflow-hidden pb-20 pt-28 sm:pt-32">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] bg-[radial-gradient(ellipse_at_18%_0%,rgba(214,255,63,0.10),transparent_62%)]" />
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 grid-veil mask-radial opacity-25" />

        <div className="shell">
          <div className="no-print flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-bone-faint transition-colors hover:text-bone"
            >
              <ArrowUpRight className="-rotate-[135deg]" />
              Back to portfolio
            </Link>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone-faint">
              Online CV — updated 2026
            </span>
          </div>

          {/* Profile header */}
          <header className="relative mt-6 overflow-hidden rounded-[26px] border border-white/[0.09] bg-white/[0.02] p-6 sm:mt-8 sm:p-9 lg:p-11">
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_10%,rgba(214,255,63,0.10),transparent_55%)]" />
            <div className="cv-header grid gap-10 lg:grid-cols-[1fr_300px] lg:items-start lg:gap-12">
              <div>
                <MaskReveal>
                  <p className="eyebrow text-lime/80">Curriculum Vitae</p>
                  <h1 className="mt-4 font-display text-[clamp(2.6rem,6vw,4.7rem)] font-medium leading-[0.94] tracking-[-0.04em] text-bone">
                    {cv.name}
                  </h1>
                </MaskReveal>

                <Reveal delay={0.1}>
                  <p className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-lime">
                    <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-lime" />
                    {cv.role}
                  </p>
                  <p className="mt-6 max-w-[62ch] text-[15px] leading-relaxed text-bone-dim">
                    {cv.summary}
                  </p>
                </Reveal>

                <Reveal delay={0.16}>
                  <ul className="mt-7 flex flex-wrap gap-2">
                    <li>
                      <a
                        href={`mailto:${cv.email}`}
                        data-cursor="Email"
                        className="inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.03] px-3.5 py-2 text-[12px] text-bone-dim transition-colors hover:border-lime/40 hover:text-lime"
                      >
                        <Mail />
                        {cv.email}
                      </a>
                    </li>
                    <li className="inline-flex items-center gap-2 rounded-full border border-white/[0.09] px-3.5 py-2 text-[12px] text-bone-dim">
                      <MapPin />
                      {cv.location}
                    </li>
                    <li className="inline-flex items-center gap-2 rounded-full border border-lime/25 bg-lime/[0.07] px-3.5 py-2 text-[12px] text-lime">
                      <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                      {cv.status}
                    </li>
                  </ul>
                </Reveal>

                <Reveal delay={0.22} className="no-print">
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <PrintCvButton />
                    <a
                      href={`mailto:${cv.email}?subject=Developer%20role`}
                      className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3 text-[13px] font-medium text-bone transition-colors hover:border-white/30 hover:bg-white/[0.06]"
                    >
                      Email me
                      <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                  <p className="mt-3 font-mono text-[9.5px] uppercase tracking-[0.14em] text-bone-faint">
                    PDF: the button opens the print dialog — choose “Save as PDF”.
                  </p>
                </Reveal>
              </div>

              <Reveal delay={0.15} className="cv-portrait mx-auto w-full max-w-[300px] lg:mx-0">
                <Tilt max={4}>
                  <div className="relative">
                    <div aria-hidden className="absolute -inset-2 rounded-[30px] border border-lime/20" />
                    <div className="cv-card relative overflow-hidden rounded-[24px] border border-white/[0.12] bg-ink-card">
                      <div className="relative aspect-[4/5]">
                        <Image
                          src={cv.photo}
                          alt={`Portrait of ${cv.name}`}
                          fill
                          priority
                          sizes="300px"
                          className="object-cover"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
                          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-bone-dim">
                            {cv.handles.github}
                          </span>
                          <span className="grid h-7 w-7 place-items-center rounded-full bg-lime text-ink">
                            <ArrowUpRight />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Tilt>
                <p className="mt-4 text-center font-mono text-[9.5px] uppercase tracking-[0.16em] text-bone-faint lg:text-left">
                  {cv.availability}
                </p>
              </Reveal>
            </div>
          </header>

          {/* In-page navigation */}
          <nav aria-label="CV sections" className="no-print mt-8">
            <ul className="flex flex-wrap gap-1.5">
              {anchors.map((anchor, index) => (
                <li key={anchor.href}>
                  <a
                    href={anchor.href}
                    className="group inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-3.5 py-2 text-[12px] text-bone-dim transition-colors hover:border-lime/35 hover:text-lime"
                  >
                    <span className="font-mono text-[9px] text-bone-faint group-hover:text-lime/70">
                      0{index + 1}
                    </span>
                    {anchor.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* About */}
          <section id="cv-about" className="cv-section mt-16 scroll-mt-28 sm:mt-20">
            <MaskReveal>
              <SectionHead
                index="01"
                label="About me"
                title="Building on both sides of the product."
                note="A short introduction: how I work and what I want next."
              />
            </MaskReveal>
            <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-12">
              <Reveal className="lg:col-span-8">
                <div className="space-y-5 text-[14.5px] leading-[1.85] text-bone-dim">
                  {cv.about.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={0.08} className="lg:col-span-4">
                <dl className="cv-card divide-y divide-white/[0.07] rounded-2xl border border-white/[0.08] bg-white/[0.02] px-5 py-2">
                  {[
                    { label: "Location", value: "Sirdaryo, Uzbekistan" },
                    { label: "Focus", value: "Full-stack web development" },
                    { label: "Status", value: "Open to work" },
                    { label: "Repositories", value: "29 public on GitHub" },
                  ].map((fact) => (
                    <div key={fact.label} className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-bone-faint">
                        {fact.label}
                      </dt>
                      <dd className="text-right text-[12.5px] text-bone">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </section>

          {/* Skills */}
          <section id="cv-skills" className="cv-section mt-16 scroll-mt-28 sm:mt-20">
            <MaskReveal>
              <SectionHead
                index="02"
                label="Technical skills"
                title="The stack behind the work."
                note="Only tools I use in real projects. Each one links back to public code."
              />
            </MaskReveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {cv.skills.map((group, index) => (
                <Reveal key={group.title} delay={index * 0.05}>
                  <div className="cv-card group h-full rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition-colors duration-500 hover:border-lime/25 hover:bg-white/[0.035]">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-[15px] font-medium tracking-tight text-bone">
                        {group.title}
                      </h3>
                      <span className="font-mono text-[9px] text-bone-faint">0{index + 1}</span>
                    </div>
                    <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-bone-faint">
                      {group.note}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-full border border-white/[0.09] bg-white/[0.02] px-2.5 py-1 text-[10.5px] text-bone-dim transition-colors group-hover:border-white/[0.16] group-hover:text-bone"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section id="cv-experience" className="cv-section mt-16 scroll-mt-28 sm:mt-20">
            <MaskReveal>
              <SectionHead
                index="03"
                label="Work experience"
                title="The honest record."
                note="I have not held a full-time role yet. This is what I have built and learned so far."
              />
            </MaskReveal>

            <div className="mt-8 border-l border-white/10 pl-6 sm:pl-8">
              {cv.experience.map((job, index) => (
                <Reveal key={`${job.company}-${job.role}`} delay={index * 0.08}>
                  <article className="cv-card group relative">
                    <span
                      aria-hidden
                      className="absolute -left-[1.78rem] top-2 h-2 w-2 -translate-x-1/2 rounded-full border border-white/30 bg-ink transition-colors duration-500 group-hover:border-lime group-hover:bg-lime sm:-left-[2.28rem]"
                    />
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="font-display text-lg font-medium tracking-tight text-bone">
                        {job.role}
                      </h3>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-lime/80">
                        {job.period}
                      </p>
                    </div>
                    <p className="mt-1 text-[13px] text-bone-dim">
                      {job.company} · {job.location}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {job.responsibilities.map((item) => (
                        <li key={item} className="flex gap-3 text-[13px] leading-relaxed text-bone-dim">
                          <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-lime/70" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {job.achievements.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-lime/25 bg-lime/[0.06] px-2.5 py-1 text-[10.5px] text-lime"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}

              <Reveal delay={0.1}>
                <article className="mt-8 rounded-2xl border border-dashed border-white/15 bg-white/[0.01] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-display text-[15px] font-medium text-bone-dim">
                      {cv.nextRolePlaceholder.title}
                    </h3>
                    <CompleteChip />
                  </div>
                  <p className="mt-2 max-w-[56ch] text-[12.5px] leading-relaxed text-bone-faint">
                    No company role to show yet. When one is added, the company, period,
                    responsibilities and achievements will appear here.
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {cv.nextRolePlaceholder.fields.map((field) => (
                      <li
                        key={field}
                        className="rounded-full border border-white/[0.08] px-2.5 py-1 text-[10.5px] text-bone-faint"
                      >
                        {field}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </div>
          </section>

          {/* Projects */}
          <section id="cv-projects" className="cv-section mt-16 scroll-mt-28 sm:mt-20">
            <MaskReveal>
              <SectionHead
                index="04"
                label="Featured projects"
                title="Real projects, public code."
                note="Three projects with public repositories. Two have live demos."
              />
            </MaskReveal>

            <div className="mt-8 space-y-5">
              {cv.projects.map((project, index) => (
                <Reveal key={project.slug} delay={index * 0.05}>
                  <article className="cv-card cv-project group overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] transition-colors duration-500 hover:border-lime/25">
                    <div className="grid sm:grid-cols-[240px_1fr]">
                      <div className="cv-project-media relative aspect-[16/10] overflow-hidden sm:aspect-auto">
                        <Image
                          src={project.image}
                          alt={`${project.title} preview`}
                          fill
                          sizes="(max-width: 640px) 100vw, 240px"
                          className="object-cover transition-transform duration-[1.1s] ease-premium group-hover:scale-[1.05]"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent to-ink/20 sm:bg-gradient-to-r" />
                      </div>
                      <div className="flex flex-col p-5 sm:p-6">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-bone-faint">
                              Project 0{index + 1}
                            </p>
                            <h3 className="mt-1.5 font-display text-lg font-medium tracking-tight text-bone">
                              {project.title}
                            </h3>
                          </div>
                          <Link
                            href={`/work/${project.slug}`}
                            className="inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-bone-faint transition-colors hover:text-lime"
                          >
                            Case study
                            <ArrowUpRight />
                          </Link>
                        </div>
                        <p className="mt-3 text-[13px] leading-relaxed text-bone-dim">
                          {project.description}
                        </p>
                        <ul className="mt-4 flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <li
                              key={tech}
                              className="rounded-full border border-white/[0.09] px-2.5 py-1 text-[10.5px] text-bone-dim"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/[0.07] pt-4">
                          {project.demo ? (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="inline-flex items-center gap-1.5 text-[12px] text-lime/90 transition-colors hover:text-lime"
                            >
                              Live demo
                              <ArrowUpRight />
                            </a>
                          ) : (
                            <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-bone-faint">
                              Source only
                            </span>
                          )}
                          <a
                            href={project.source}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1.5 text-[12px] text-bone-dim transition-colors hover:text-bone"
                          >
                            GitHub
                            <ArrowUpRight />
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Education and languages */}
          <div className="cv-edu-grid mt-16 grid gap-10 sm:mt-20 lg:grid-cols-2 lg:gap-12">
            <section id="cv-education" className="cv-section scroll-mt-28">
              <MaskReveal>
                <SectionHead index="05" label="Education" title="Study and training." />
              </MaskReveal>
              <div className="mt-6 space-y-4">
                {cv.education.length ? (
                  cv.education.map((item) => (
                    <article
                      key={`${item.institution}-${item.program}`}
                      className="cv-card rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-[15px] font-medium text-bone">
                          {item.institution}
                        </h3>
                        <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-lime/80">
                          {item.period}
                        </p>
                      </div>
                      <p className="mt-1 text-[13px] text-bone-dim">{item.program}</p>
                      {item.coursework.length ? (
                        <p className="mt-3 text-[12px] leading-relaxed text-bone-faint">
                          Coursework: {item.coursework.join(", ")}
                        </p>
                      ) : null}
                    </article>
                  ))
                ) : (
                  <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.01] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-display text-[15px] font-medium text-bone-dim">
                        Education details
                      </h3>
                      <CompleteChip />
                    </div>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-bone-faint">
                      No institution is listed yet. Nothing is added that I cannot confirm.
                    </p>
                    <dl className="mt-4 space-y-2.5">
                      {["Institution", "Degree or study program", "Dates", "Relevant coursework"].map(
                        (field) => (
                          <div
                            key={field}
                            className="flex items-baseline justify-between gap-4 border-b border-dashed border-white/[0.08] pb-2.5 last:border-0 last:pb-0"
                          >
                            <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-bone-faint">
                              {field}
                            </dt>
                            <dd className="font-mono text-[10px] text-bone-faint/70">—</dd>
                          </div>
                        ),
                      )}
                    </dl>
                  </div>
                )}
              </div>
            </section>

            <section id="cv-languages" className="cv-section scroll-mt-28">
              <MaskReveal>
                <SectionHead index="06" label="Languages" title="Languages I speak." />
              </MaskReveal>
              <div className="mt-6 space-y-4">
                {cv.languages.length ? (
                  cv.languages.map((language) => (
                    <article
                      key={language.name}
                      className="cv-card flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5"
                    >
                      <h3 className="font-display text-[15px] font-medium text-bone">
                        {language.name}
                      </h3>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-bone-dim">
                        {language.level}
                      </p>
                    </article>
                  ))
                ) : (
                  <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.01] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-display text-[15px] font-medium text-bone-dim">
                        Language details
                      </h3>
                      <CompleteChip />
                    </div>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-bone-faint">
                      No language level is listed yet. Levels are only shown when I can state them.
                    </p>
                    <div className="mt-4 space-y-2.5">
                      {["Language", "Proficiency level"].map((field) => (
                        <div
                          key={field}
                          className="flex items-baseline justify-between gap-4 border-b border-dashed border-white/[0.08] pb-2.5 last:border-0 last:pb-0"
                        >
                          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-bone-faint">
                            {field}
                          </span>
                          <span className="font-mono text-[10px] text-bone-faint/70">—</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Contact */}
          <section id="cv-contact" className="cv-section mt-16 scroll-mt-28 sm:mt-20">
            <MaskReveal>
              <div className="cv-card relative overflow-hidden rounded-[26px] border border-white/[0.09] bg-white/[0.02] p-6 sm:p-9">
                <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_100%,rgba(214,255,63,0.10),transparent_60%)]" />
                <SectionLabel index="07">Contact</SectionLabel>
                <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                  <div>
                    <h2 className="font-display text-[clamp(1.9rem,4.4vw,3.2rem)] font-medium leading-[1.02] tracking-[-0.035em] text-bone">
                      Let&apos;s build{" "}
                      <span className="lime-gradient font-serif italic tracking-[-0.02em]">
                        something great.
                      </span>
                    </h2>
                    <p className="mt-4 max-w-[48ch] text-[14px] leading-relaxed text-bone-dim">
                      Open to full-time roles, freelance work and remote teams. The fastest reply
                      is on Telegram.
                    </p>
                    <a
                      href={`mailto:${cv.email}`}
                      className="mt-6 inline-flex items-center gap-3 font-display text-lg tracking-tight text-bone transition-colors hover:text-lime sm:text-xl"
                    >
                      <Mail className="h-4 w-4" />
                      {cv.email}
                    </a>
                  </div>
                  <div className="no-print">
                    <PrintCvButton label="Download CV" />
                  </div>
                </div>

                <div className="mt-8 grid gap-2.5 border-t border-white/[0.07] pt-6 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { label: "GitHub", value: cv.handles.github, href: cv.links.github },
                    { label: "LinkedIn", value: cv.handles.linkedin, href: cv.links.linkedin },
                    { label: "Telegram", value: cv.handles.telegram, href: cv.links.telegram },
                    { label: "Location", value: cv.location, href: "" },
                  ].map((item) =>
                    item.href ? (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] px-4 py-3 transition-colors hover:border-lime/30"
                      >
                        <span>
                          <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-bone-faint">
                            {item.label}
                          </span>
                          <span className="mt-1 block truncate text-[12.5px] text-bone-dim transition-colors group-hover:text-bone">
                            {item.value}
                          </span>
                        </span>
                        <ArrowUpRight className="text-bone-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime" />
                      </a>
                    ) : (
                      <div
                        key={item.label}
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] px-4 py-3"
                      >
                        <span>
                          <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-bone-faint">
                            {item.label}
                          </span>
                          <span className="mt-1 block text-[12.5px] text-bone-dim">{item.value}</span>
                        </span>
                        <MapPin className="text-bone-faint" />
                      </div>
                    ),
                  )}
                </div>
              </div>
            </MaskReveal>
          </section>
        </div>
      </main>
      <div className="no-print">
        <Footer />
      </div>
    </>
  );
}
