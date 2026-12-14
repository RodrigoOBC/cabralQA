import type { Metadata } from "next";
import Link from "@/components/localized-link";
import { tags, tagSlug } from "@/lib/content";
import { getPortfolioContent } from "@/content/portfolio";
import { getContent } from "@/lib/localized-content";
import { localizedTag } from "@/lib/localized-tags";
import { isLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icon";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? { title: getContent(locale).topics.title } : {};
}

export default async function TagIndex({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { topics, blog } = getContent(locale);
  const articles = getPortfolioContent(locale).articles.filter((article) => article.source !== "blog");
  const publishedTags = tags.filter((tag) => articles.some((article) => article.tags.includes(tag)));
  return <main id="conteudo" className="inner-main narrow-main"><Link className="back-link" href="/blog"><Icon name="back" size={17} />{blog.allNotes}</Link><header className="page-heading"><h1>{topics.heading}</h1><p>{topics.intro}</p></header><ul className="tag-index">{publishedTags.map((tag) => {
    const count = articles.filter((article) => article.tags.includes(tag)).length;
    return <li key={tag}><Link href={`/blog/tags/${tagSlug(tag)}`}><span>#{localizedTag(tag, locale)}</span><span className="tag-count">{count} {count === 1 ? topics.oneNote : topics.manyNotes} <Icon name="arrow" size={18} /></span></Link></li>;
  })}</ul></main>;
}
