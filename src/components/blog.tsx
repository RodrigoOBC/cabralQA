import Link from "./localized-link";
import { articles, dateLabel, tagSlug, type Article } from "@/lib/content";
import { Icon } from "./icon";

export function Tags({ values }: { values: string[] }) {
  return <ul className="tag-links" aria-label="Assuntos">{values.map((tag) => <li key={tag}><Link href={`/blog/tags/${tagSlug(tag)}`}>#{tag}</Link></li>)}</ul>;
}

export function PostCard({ article }: { article: Article }) {
  return <article className="post-card"><Icon name="bookmark" size={30} /><h2><Link className="stretched-link" href={`/blog/${article.slug}`}>{article.title}</Link></h2><p>{article.summary}</p><div className="post-card-footer"><time dateTime={article.date}>{dateLabel(article.date)}</time><Tags values={article.tags} /></div></article>;
}

export function BlogPreview() {
  return <section className="blog-preview section" aria-labelledby="blog-heading"><div className="section-topline"><div><p className="eyebrow">Aprender, construir, compartilhar</p><h2 id="blog-heading">Do outro lado do código.</h2></div><Link className="text-link" href="/blog">Todas as notas <Icon name="arrow" size={18} /></Link></div><div className="blog-preview-grid">{articles.slice(0, 2).map((article) => <PostCard key={article.slug} article={article} />)}</div></section>;
}
