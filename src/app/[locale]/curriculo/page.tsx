import type { Metadata } from "next";
import Link from "@/components/localized-link";
import { getPortfolioContent } from "@/content/portfolio";
import { getContent } from "@/lib/localized-content";
import { isLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { PrintButton } from "@/components/portfolio-interactions";
import { Icon } from "@/components/icon";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? { title: getContent(locale).resume.title } : {};
}

export default async function Resume({ params }: Readonly<{ params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const labels = getContent(locale).resume;
  const { experiences, profile } = getPortfolioContent(locale);
  return <main id="conteudo" className="inner-main resume-main"><div className="resume-toolbar"><Link className="back-link" href="/"><Icon name="back" size={17} />{labels.back}</Link><PrintButton label={labels.print} /></div><header className="page-heading"><p className="eyebrow">{labels.eyebrow}</p><h1>{profile.name}.</h1><p>{labels.subtitle}</p></header><p className="notice">{labels.notice}</p><section className="resume-section"><h2>{labels.about}</h2><p>{profile.description} {labels.aboutExtra}</p></section><section className="resume-section"><h2>{labels.experience}</h2>{experiences.map((experience, index) => <article key={`${experience.company}-${index}`}><div className="resume-role"><h3>{experience.role}</h3><span>{experience.period}</span></div><p className="accent">{experience.company}</p><ul>{experience.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></article>)}</section><section className="resume-section"><h2>{labels.skills}</h2><p>{labels.skillsText}</p></section><section className="resume-section"><h2>{labels.contact}</h2><a href={`mailto:${profile.email}`} className="inline-link">{profile.email}</a></section></main>;
}
