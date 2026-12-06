import type { Metadata } from "next";
import Link from "@/components/localized-link";
import { notFound } from "next/navigation";
import { articles, tags, tagSlug } from "@/lib/content";
import { PostCard } from "@/components/blog";
import { Icon } from "@/components/icon";

export function generateStaticParams() { return tags.map((tag) => ({ tag: tagSlug(tag) })); }

export async function generateMetadata({ params }: { params: Promise<{ tag: string }> }): Promise<Metadata> {
  const { tag: slug } = await params;
  return { title: tags.find((tag) => tagSlug(tag) === slug) ?? "Assunto não encontrado" };
}

export default async function TagPage({ params }: { params: Promise<{ tag: string }> }) {
  const { tag: slug } = await params;
  const tag = tags.find((item) => tagSlug(item) === slug);
  if (!tag) notFound();
  const matching = articles.filter((article) => article.tags.includes(tag));
  return <main id="conteudo" className="inner-main blog-main"><Link className="back-link" href="/blog/tags"><Icon name="back" size={17} />Todos os assuntos</Link><header className="page-heading"><p className="eyebrow">Notas sobre</p><h1 className="tag-heading">#{tag}</h1><p>{matching.length} {matching.length === 1 ? "nota para explorar" : "notas para explorar"}</p></header><div className="posts-grid">{matching.map((article) => <PostCard key={article.slug} article={article} />)}</div></main>;
}
