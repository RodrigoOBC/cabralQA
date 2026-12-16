import type { Metadata } from "next";
import Link from "@/components/localized-link";
import { getPortfolioContent } from "@/content/portfolio";
import { getContent } from "@/lib/localized-content";
import { isLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icon";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { archive } = getContent(locale);
  return { title: archive.title, description: archive.description };
}

export default async function Archive({ params }: Readonly<{ params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { archive, project: labels } = getContent(locale);
  const { projects } = getPortfolioContent(locale);
  return <main id="conteudo" className="inner-main archive-main"><Link className="back-link" href="/#projetos"><Icon name="back" size={17} />{archive.back}</Link><header className="page-heading"><h1>{archive.heading}</h1><p>{archive.intro}</p></header><p className="archive-intro">{archive.descriptionLong}</p><div className="archive-table-wrapper"><table className="archive-table"><caption className="sr-only">{archive.caption}</caption><thead><tr><th scope="col">{archive.year}</th><th scope="col">{archive.project}</th><th scope="col" className="archive-category">{labels.category}</th><th scope="col" className="archive-tech">{labels.technologies}</th><th scope="col"><span className="sr-only">{archive.open}</span></th></tr></thead><tbody>{projects.map((project) => <tr key={project.slug}><td className="archive-year">{project.year}</td><td className="archive-title"><Link href={`/projetos/${project.slug}`}>{project.title}</Link><details className="archive-details"><summary>{archive.details}</summary><p>{project.category}</p><p>{project.technologies.join(" / ")}</p></details></td><td className="archive-category">{project.category}</td><td className="archive-tech">{project.technologies.join(" / ")}</td><td><Link className="archive-open" href={`/projetos/${project.slug}`} aria-label={`${archive.open} ${project.title}`}><Icon name="external" size={18} /></Link></td></tr>)}</tbody></table></div><p className="demo-note">{archive.note}</p></main>;
}
