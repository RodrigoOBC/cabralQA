import type { Metadata } from "next";
import Link from "@/components/localized-link";
import { articles, tags, tagSlug } from "@/lib/content";
import { Icon } from "@/components/icon";

export const metadata: Metadata = { title: "Assuntos do blog" };

export default function TagIndex() {
  return <main id="conteudo" className="inner-main narrow-main"><Link className="back-link" href="/blog"><Icon name="back" size={17} />Todas as notas</Link><header className="page-heading"><h1>Por assunto.</h1><p>Um caminho para a próxima descoberta.</p></header><ul className="tag-index">{tags.map((tag) => <li key={tag}><Link href={`/blog/tags/${tagSlug(tag)}`}><span>#{tag}</span><span className="tag-count">{articles.filter((article) => article.tags.includes(tag)).length} notas <Icon name="arrow" size={18} /></span></Link></li>)}</ul></main>;
}
