import type { Metadata } from "next";
import Link from "@/components/localized-link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/content";
import { getPortfolioContent } from "@/content/portfolio";
import { getContent } from "@/lib/localized-content";
import { isLocale } from "@/lib/i18n";
import { ProjectArt } from "@/components/project-art";
import { Icon } from "@/components/icon";

export function generateStaticParams() { return projects.map((project) => ({ slug: project.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const project = getPortfolioContent(locale).projects.find((item) => item.slug === slug);
  return { title: project?.title ?? getContent(locale).project.notFound, description: project?.description };
}

export default async function ProjectPage({ params }: Readonly<{ params: Promise<{ locale: string; slug: string }> }>) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const { projects } = getPortfolioContent(locale);
  const labels = getContent(locale).project;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return <main id="conteudo" className="inner-main case-main"><Link className="back-link" href="/arquivo"><Icon name="back" size={17} />{labels.allProjects}</Link><header className="page-heading case-heading"><p className="eyebrow">{labels.conceptualStudy} / {project.year}</p><h1>{project.title}</h1><p>{project.description}</p></header><div className="case-preview"><ProjectArt variant={project.variant} locale={locale} /></div><div className="case-details"><aside><h2>{labels.summary}</h2><dl><dt>{labels.category}</dt><dd>{project.category}</dd><dt>{labels.technologies}</dt><dd>{project.technologies.join(", ")}</dd><dt>{labels.nature}</dt><dd>{labels.demo}</dd></dl></aside><div><section><h2>{labels.concept}</h2><p>{project.description}</p><p>{labels.conceptDescription}</p></section><section><h2>{labels.decisions}</h2><p>{labels.decisionsDescription}</p><p>{labels.implementation}</p></section><section><h2>{labels.nextStep}</h2><p>{labels.nextStepDescription}</p></section></div></div><Link className="next-project text-link" href={`/projetos/${next.slug}`}>{labels.nextStudy}: {next.title} <Icon name="arrow" /></Link></main>;
}
