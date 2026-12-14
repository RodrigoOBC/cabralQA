import type { Metadata } from "next";
import Link from "@/components/localized-link";
import { getPortfolioContent } from "@/content/portfolio";
import { getContent } from "@/lib/localized-content";
import { isLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/blog";
import { Icon } from "@/components/icon";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { blog } = getContent(locale);
  return { title: blog.metadataTitle, description: blog.metadataDescription };
}

export default async function Blog({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { blog } = getContent(locale);
  const articles = getPortfolioContent(locale).articles.filter((article) => article.source !== "blog");
  return <main id="conteudo" className="inner-main blog-main"><Link className="back-link" href="/"><Icon name="back" size={17} />{blog.backHome}</Link><header className="page-heading centered"><p className="eyebrow">{blog.eyebrow}</p><h1>{blog.heading}</h1><p>{blog.intro}</p></header><div className="blog-toolbar"><span>{articles.length} {blog.notes}</span><Link className="text-link" href="/blog/tags">{blog.exploreTags} <Icon name="arrow" size={17} /></Link></div><div className="posts-grid">{articles.map((article) => <PostCard key={article.slug} article={article} locale={locale} />)}</div></main>;
}
