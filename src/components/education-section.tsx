import type { EducationEntry } from "@/content/education";
import { getContent } from "@/lib/localized-content";
import type { Locale } from "@/lib/i18n";

export function EducationContent({ items, locale }: Readonly<{ items: EducationEntry[]; locale: Locale }>) {
  const labels = getContent(locale).education;
  if (!items.length) return <p className="education-empty">{labels.empty}</p>;

  return <div className="education-groups">
    {(["education", "course"] as const).map((type) => {
      const entries = items.filter((item) => item.type === type);
      if (!entries.length) return null;
      return <div key={type}>
        <h3 className="education-group-title">{labels[type]}</h3>
        <ul className="education-list">{entries.map((item) => <li key={item.id} className="education-card">
          <p className="education-period">{item.period}</p>
          <h4>{item.title}</h4>
          <p className="education-institution">{item.institution}</p>
          {item.description && <p className="education-description">{item.description}</p>}
          {item.certificateUrl && <a className="education-certificate" href={item.certificateUrl} target="_blank" rel="noopener noreferrer">{labels.certificate} <span aria-hidden="true">↗</span><span className="sr-only"> {labels.newTab}</span></a>}
        </li>)}</ul>
      </div>;
    })}
  </div>;
}
