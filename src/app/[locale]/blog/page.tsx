import type { Metadata } from "next";
import Link from "@/components/localized-link";
import { articles } from "@/lib/content";
import { PostCard } from "@/components/blog";
import { Icon } from "@/components/icon";

export const metadata: Metadata = { title: "Notas sobre design e código", description: "Aprendizados sobre acessibilidade, interfaces e o processo de construir para a web." };

export default function Blog() {
  return <main id="conteudo" className="inner-main blog-main"><Link className="back-link" href="/"><Icon name="back" size={17} />Voltar ao início</Link><header className="page-heading centered"><p className="eyebrow">Um caderno aberto</p><h1>Entre ideias<br />e linhas de código.</h1><p>Notas sobre o que aprendo enquanto construo.</p></header><div className="blog-toolbar"><span>{articles.length} notas para explorar</span><Link className="text-link" href="/blog/tags">Explorar por assunto <Icon name="arrow" size={17} /></Link></div><div className="posts-grid">{articles.map((article) => <PostCard key={article.slug} article={article} />)}</div></main>;
}
