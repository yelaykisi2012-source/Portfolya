/**
 * All CV information lives here. Edit this file to update the /cv page.
 *
 * Facts come from the portfolio data and public GitHub repositories.
 * Do not add a job, degree, language level or achievement you cannot prove.
 * When a field is missing, the page shows an honest "to complete" placeholder.
 *
 * Projects are read from `lib/content.ts`, so the CV and the portfolio always
 * show the same three real projects. Edit their text there.
 */

import { content, site } from "./content";

export type CvSkillGroup = {
  title: string;
  note: string;
  skills: string[];
};

export type CvExperience = {
  company: string;
  role: string;
  period: string;
  location: string;
  responsibilities: string[];
  achievements: string[];
};

export type CvEducation = {
  institution: string;
  program: string;
  period: string;
  coursework: string[];
};

export type CvLanguage = {
  name: string;
  level: string;
};

export const cv = {
  /** Header */
  name: site.name,
  role: "Full-Stack Developer",
  summary:
    "Full-stack developer from Sirdaryo, Uzbekistan. One year of hands-on practice building web apps with React, Next.js, TypeScript, Node.js, Python and PHP. I am looking for a first full-time role in a product team.",
  location: site.location.en,
  email: site.email,
  photo: site.photo,
  status: "Open to work",
  availability: "Available for full-time roles and freelance projects",
  links: site.links,
  handles: site.handles,

  /** About */
  about: [
    "I learn by building. Every repository is public — from small practice pages to apps with live demos. I work on both sides of a product: the interface people see and the logic behind it.",
    "I care about the last 10%: fast pages, clear layouts, readable code and details that make a product feel finished. My goal is to join a product team, ship real features and grow as an engineer.",
  ],

  /** Technical skills. Only technologies used in real projects. */
  skills: [
    {
      title: "Programming Languages",
      note: "Used in real projects",
      skills: ["JavaScript", "TypeScript", "Python", "PHP"],
    },
    {
      title: "Frontend Development",
      note: "Interfaces and layout",
      skills: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"],
    },
    {
      title: "Backend Development",
      note: "APIs, data and logic",
      skills: ["Node.js", "FastAPI", "REST APIs", "SQLite", "PHP"],
    },
    {
      title: "Frameworks & Libraries",
      note: "What I build with",
      skills: ["React", "Next.js", "FastAPI", "Tailwind CSS", "Framer Motion"],
    },
    {
      title: "Tools & Technologies",
      note: "Daily workflow",
      skills: ["Git", "GitHub", "Vercel", "npm", "OpenAI API", "FFmpeg"],
    },
  ] as CvSkillGroup[],

  /** Work experience. Real record only: no full-time role yet. */
  experience: [
    {
      company: "Independent practice",
      role: "Self-taught developer",
      period: "1+ year",
      location: "Sirdaryo, Uzbekistan",
      responsibilities: [
        "Built and deployed web apps with React, Next.js, TypeScript and Node.js.",
        "Used Python and PHP for smaller projects and experiments.",
        "Published the work on GitHub and shipped live demos on Vercel.",
      ],
      achievements: ["29 public repositories", "Live demos on Vercel", "476 automated tests in KSENUS AI"],
    },
  ] as CvExperience[],

  /** Shown when no next role is added yet. */
  nextRolePlaceholder: {
    title: "Next role",
    fields: ["Company", "Job title", "Employment period", "Responsibilities", "Achievements"],
  },

  /** Education is not known. Add real entries here to replace the placeholder. */
  education: [] as CvEducation[],

  /** Language levels are not known. Add real entries here. */
  languages: [] as CvLanguage[],

  /** Featured projects come from the portfolio, so the facts stay in one place. */
  projects: content.en.work.projects.map((project) => ({
    title: project.title,
    description: project.description,
    stack: project.stack,
    image: project.image,
    demo: project.demo,
    source: project.source,
    slug: project.slug,
  })),
};
