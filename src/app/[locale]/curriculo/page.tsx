import type { Metadata } from "next";
import Link from "@/components/localized-link";
import { getPortfolioContent } from "@/content/portfolio";
import { certifications, education, type EducationEntry } from "@/content/education";
import { getContent } from "@/lib/localized-content";
import { isLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icon";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { title, summary } = getContent(locale).resume;
  return { title, description: summary };
}

function ResumeList({ rows }: { rows: string[][] }) {
  return (
    <dl className="resume-list">
      {rows.map(([term, value]) => (
        <div key={term}><dt>{term}</dt><dd>{value}</dd></div>
      ))}
    </dl>
  );
}

function Studies({ entries, completedLabel }: { entries: EducationEntry[]; completedLabel: string }) {
  return entries.map(({ id, title, institution, period, completed }) => (
    <article key={id}>
      <div className="resume-role"><h3>{title}</h3><span>{period}</span></div>
      <p className="accent">{institution}{completed && ` · ${completedLabel}`}</p>
    </article>
  ));
}

export default async function Resume({ params }: Readonly<{ params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const labels = getContent(locale).resume;
  const { experiences, profile } = getPortfolioContent(locale);
  const degrees = education[locale].filter((item) => item.type === "education");
  const courses = education[locale].filter((item) => item.type === "course");
  const visibleCertifications = certifications
    .map(({ name, issuer, year, url }) => ({
      name: name[locale].trim(), issuer: issuer.trim(), year: year.trim(), url: url.trim(),
    }))
    .filter(({ name }) => name !== "");

  return (
    <main id="conteudo" className="inner-main resume-main">
      <div className="resume-toolbar">
        <Link className="back-link" href="/"><Icon name="back" size={17} />{labels.back}</Link>
        <a className="button" href={`/rodrigo-cabral-${locale}.pdf`} download>
          <Icon name="download" size={17} />{labels.download}
        </a>
      </div>
      <header className="page-heading">
        <p className="eyebrow">{labels.title}</p>
        <h1>{profile.name}</h1>
        <p>QA Tech Lead · {labels.country}</p>
        <a href={`mailto:${profile.email}`} className="inline-link">{profile.email}</a>
      </header>
      <section className="resume-section">
        <h2>{labels.about}</h2>
        <p>{labels.summary}</p>
      </section>
      <section className="resume-section" aria-labelledby="recent-experience">
        <h2 id="recent-experience">{labels.experience}</h2>
        {experiences.slice(0, 2).map(({ company, role, period, bullets }) => (
          <article key={`${company}-${period}`}>
            <div className="resume-role"><h3>{role}</h3><span>{period}</span></div>
            <p className="accent">{company}</p>
            <ul>{bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
          </article>
        ))}
        <Link className="inline-link resume-history" href="/#experiencia">{labels.fullHistory}</Link>
      </section>
      <section className="resume-section">
        <h2>{labels.skills}</h2>
        <ResumeList rows={labels.categories} />
      </section>
      <section className="resume-section" aria-labelledby="resume-education">
        <h2 id="resume-education">{labels.education}</h2>
        <Studies entries={degrees} completedLabel={labels.completed} />
      </section>
      {visibleCertifications.length > 0 && (
        <section className="resume-section" aria-labelledby="resume-certifications">
          <h2 id="resume-certifications">{labels.certifications}</h2>
          {visibleCertifications.map(({ name, issuer, year, url }) => (
            <article key={`${name}-${issuer}-${year}`}>
              <div className="resume-role"><h3>{name}</h3>{year && <span>{year}</span>}</div>
              {issuer && <p className="accent">{issuer}</p>}
              {url && <a className="inline-link" href={url}>{labels.validate}<span className="sr-only">: {name}</span></a>}
            </article>
          ))}
        </section>
      )}
      <section className="resume-section" aria-labelledby="resume-courses">
        <h2 id="resume-courses">{labels.courses}</h2>
        <Studies entries={courses} completedLabel={labels.completed} />
      </section>
      <section className="resume-section">
        <h2>{labels.languages}</h2>
        <ResumeList rows={labels.proficiency} />
      </section>
    </main>
  );
}
