import Link from "./localized-link";
import { articles, tagSlug, type Article } from "@/lib/content";
import { Icon } from "./icon";
import { formatLocalizedDate, type Locale } from "@/lib/i18n";
import { getContent } from "@/lib/localized-content";

export function Tags({ values, locale = "pt" }: { values: string[]; locale?: Locale }) {
  return <ul className="tag-links" aria-label={getContent(locale).blog.topics}>{values.map((tag) => <li key={tag}><Link href={`/blog/tags/${tagSlug(tag)}`}>#{tag}</Link></li>)}</ul>;
}

export function PostCard({ article, locale = "pt" }: { article: Article; locale?: Locale }) {
  return <article className="post-card"><Icon name="bookmark" size={30} /><h2><Link className="stretched-link" href={`/blog/${article.slug}`}>{article.title}</Link></h2><p>{article.summary}</p><div className="post-card-footer"><time dateTime={article.date}>{formatLocalizedDate(article.date, locale)}</time><Tags values={article.tags} locale={locale} /></div></article>;
}

export function BlogPreview() {
  return <section className="blog-preview section" aria-labelledby="blog-heading"><div className="section-topline"><div><p className="eyebrow">Aprender, construir, compartilhar</p><h2 id="blog-heading">Do outro lado do código.</h2></div><Link className="text-link" href="/blog">Todas as notas <Icon name="arrow" size={18} /></Link></div><div className="blog-preview-grid">{articles.slice(0, 2).map((article) => <PostCard key={article.slug} article={article} />)}</div></section>;
}
