import type { Metadata } from "next";
import Link from "@/components/localized-link";
import { notFound } from "next/navigation";
import { blogArticles } from "@/lib/content";
import { getPortfolioContent } from "@/content/portfolio";
import { getContent } from "@/lib/localized-content";
import { formatLocalizedDate, isLocale } from "@/lib/i18n";
import { Tags } from "@/components/blog";
import { CodePanel } from "@/components/code-panel";
import { Icon } from "@/components/icon";

export function generateStaticParams() { return blogArticles.map((article) => ({ slug: article.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const article = getPortfolioContent(locale).articles.find((item) => item.source === "blog" && item.slug === slug);
  return { title: article?.title ?? getContent(locale).errors.notFound, description: article?.summary };
}

export default async function ArticlePage({ params }: Readonly<{ params: Promise<{ locale: string; slug: string }> }>) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const articles = getPortfolioContent(locale).articles.filter((item) => item.source === "blog");
  const { blog } = getContent(locale);
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  const next = articles[(articles.indexOf(article) + 1) % articles.length];
  return <main id="conteudo" className="inner-main article-main"><Link className="back-link" href="/blog"><Icon name="back" size={17} />{blog.allNotes}</Link><article><header className="article-header"><p className="eyebrow">{article.readTime} {blog.reading}</p><h1>{article.title}</h1><div className="article-meta"><time dateTime={article.date}>{formatLocalizedDate(article.date, locale)}</time><Tags values={article.tags} locale={locale} /></div><p className="article-summary">{article.summary}</p></header><div className="article-body">{article.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.code && <CodePanel code={section.code} language={section.language ?? "Code"} locale={locale} />}</section>)}</div><footer className="article-footer"><p className="demo-note">{blog.original}</p><Link href={`/blog/${next.slug}`} className="next-article"><span>{blog.continueReading}</span><strong>{next.title}</strong><Icon name="arrow" size={24} /></Link></footer></article></main>;
}
