import type { Metadata } from "next";
import Link from "@/components/localized-link";
import { notFound } from "next/navigation";
import { tags, tagSlug } from "@/lib/content";
import { getPortfolioContent } from "@/content/portfolio";
import { getContent } from "@/lib/localized-content";
import { localizedTag } from "@/lib/localized-tags";
import { isLocale } from "@/lib/i18n";
import { PostCard } from "@/components/blog";
import { Icon } from "@/components/icon";

export function generateStaticParams() { return tags.map((tag) => ({ tag: tagSlug(tag) })); }

export async function generateMetadata({ params }: { params: Promise<{ locale: string; tag: string }> }): Promise<Metadata> {
  const { locale, tag: slug } = await params;
  if (!isLocale(locale)) return {};
  const tag = tags.find((item) => tagSlug(item) === slug);
  return { title: tag ? localizedTag(tag, locale) : getContent(locale).topics.notFound };
}

export default async function TagPage({ params }: { params: Promise<{ locale: string; tag: string }> }) {
  const { locale, tag: slug } = await params;
  if (!isLocale(locale)) notFound();
  const tag = tags.find((item) => tagSlug(item) === slug);
  if (!tag) notFound();
  const { articles } = getPortfolioContent(locale);
  const { topics } = getContent(locale);
  const tagged = articles.filter((article) => article.tags.includes(tag));
  const published = tagged.filter((article) => article.source !== "blog");
  const matching = published.length ? published : tagged;
  return <main id="conteudo" className="inner-main blog-main"><Link className="back-link" href="/blog/tags"><Icon name="back" size={17} />{topics.all}</Link><header className="page-heading"><p className="eyebrow">{topics.notesAbout}</p><h1 className="tag-heading">#{localizedTag(tag, locale)}</h1><p>{matching.length} {matching.length === 1 ? topics.oneNote : topics.manyNotes}</p></header><div className="posts-grid">{matching.map((article) => <PostCard key={article.slug} article={article} locale={locale} />)}</div></main>;
}
