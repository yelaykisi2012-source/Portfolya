import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/case-study";
import { Footer } from "@/components/footer";
import { content, site } from "@/lib/content";

const projects = content.en.work.projects;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};

  return {
    title: `${project.title} — Case study`,
    description: project.study.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} — ${site.name}`,
      description: project.study.summary,
      url: `/work/${project.slug}`,
      images: [{ url: project.image, alt: `${project.title} preview` }],
    },
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exists = projects.some((project) => project.slug === slug);
  if (!exists) notFound();

  return (
    <>
      <CaseStudy slug={slug} />
      <Footer />
    </>
  );
}
