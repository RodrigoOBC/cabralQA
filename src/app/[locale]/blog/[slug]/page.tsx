import type { Metadata } from "next";
import Link from "@/components/localized-link";
import { notFound } from "next/navigation";
import { articles, dateLabel } from "@/lib/content";
import { Tags } from "@/components/blog";
import { CodePanel } from "@/components/code-panel";
import { Icon } from "@/components/icon";

export function generateStaticParams() { return articles.map((article) => ({ slug: article.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  return { title: article?.title ?? "Nota não encontrada", description: article?.summary };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  const next = articles[(articles.indexOf(article) + 1) % articles.length];
  return <main id="conteudo" className="inner-main article-main"><Link className="back-link" href="/blog"><Icon name="back" size={17} />Todas as notas</Link><article><header className="article-header"><p className="eyebrow">{article.readTime} de leitura</p><h1>{article.title}</h1><div className="article-meta"><time dateTime={article.date}>{dateLabel(article.date)}</time><Tags values={article.tags} /></div><p className="article-summary">{article.summary}</p></header><div className="article-body">{article.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.code && <CodePanel code={section.code} language={section.language ?? "Código"} />}</section>)}</div><footer className="article-footer"><p className="demo-note">Texto original produzido para este portfólio demonstrativo.</p><Link href={`/blog/${next.slug}`} className="next-article"><span>Continue a leitura</span><strong>{next.title}</strong><Icon name="arrow" size={24} /></Link></footer></article></main>;
}
