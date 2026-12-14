import Link from "./localized-link";
import { tagSlug, type Article } from "@/lib/content";
import { Icon } from "./icon";
import { formatLocalizedDate, type Locale } from "@/lib/i18n";
import { getContent } from "@/lib/localized-content";
import { localizedTag } from "@/lib/localized-tags";

export function Tags({ values, locale = "pt" }: { values: string[]; locale?: Locale }) {
  return <ul className="tag-links" aria-label={getContent(locale).blog.topics}>{values.map((tag) => <li key={tag}><Link href={`/blog/tags/${tagSlug(tag)}`}>#{localizedTag(tag, locale)}</Link></li>)}</ul>;
}

const sources = { blog: "Blog", medium: "Medium" };

export function PostCard({ article, locale = "pt" }: { article: Article; locale?: Locale }) {
  const source = sources[article.source];
  return <article className="post-card">
    <span className="post-source">
      <Icon name={article.source === "blog" ? "bookmark" : article.source} size={30} />
      {source}{article.source === "medium" && <> · {getContent(locale).blog.articleLanguages[article.language]}</>}
    </span>
    <h2>{article.source === "blog"
      ? <Link className="stretched-link" href={`/blog/${article.slug}`}>{article.title}</Link>
      : <a className="stretched-link" href={article.url} hrefLang={article.language === "pt" ? "pt-BR" : "en"} target="_blank" rel="noopener noreferrer">
          <span lang={article.language === "pt" ? "pt-BR" : "en"}>{article.title}</span><span className="sr-only"> — {source} {getContent(locale).blog.newTab}</span>
        </a>}
    </h2>
    <p>{article.summary}</p>
    <div className="post-card-footer">
      <time dateTime={article.date}>{formatLocalizedDate(article.date, locale)}</time>
      <Tags values={article.tags} locale={locale} />
    </div>
  </article>;
}

export function BlogPreview({ articles, locale }: { articles: Article[]; locale: Locale }) {
  const { homeSections, blog } = getContent(locale);
  return <section className="blog-preview section" aria-labelledby="blog-heading"><div className="section-topline"><div><p className="eyebrow">{homeSections.blogEyebrow}</p><h2 id="blog-heading">{homeSections.blogHeading}</h2></div><Link className="text-link" href="/blog">{blog.allNotes} <Icon name="arrow" size={18} /></Link></div><div className="blog-preview-grid">{articles.slice(0, 2).map((article) => <PostCard key={article.slug} article={article} locale={locale} />)}</div></section>;
}
