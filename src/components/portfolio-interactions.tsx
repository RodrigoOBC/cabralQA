"use client";

import Link from "./localized-link";
import { useRef, useState } from "react";
import { experiences, type Project } from "@/lib/content";
import { Icon } from "./icon";
import type { Experience } from "@/content/portfolio";
import { getContent } from "@/lib/localized-content";
import type { Locale } from "@/lib/i18n";

export function ExperienceTabs({ items = experiences, label = "Experiências demonstrativas" }: Readonly<{ items?: Experience[]; label?: string }>) {
  const [active, setActive] = useState(0);
  const [expandedRole, setExpandedRole] = useState<number | null>(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const companies = Array.from(new Set(items.map((experience) => experience.company)));
  const selectCompany = (index: number) => {
    if (index !== active) setExpandedRole(0);
    setActive(index);
  };
  return <div className="experience-inner">
    <div className="experience-tabs" role="tablist" aria-label={label}>
      {companies.map((company, index) => <button key={company} ref={(element) => { refs.current[index] = element; }} role="tab" id={`experience-tab-${index}`} aria-selected={active === index} aria-controls={`experience-panel-${index}`} tabIndex={active === index ? 0 : -1} onClick={() => selectCompany(index)} onKeyDown={(event) => {
        let next: number;
        if (["ArrowDown", "ArrowRight"].includes(event.key)) next = (index + 1) % companies.length;
        else if (["ArrowUp", "ArrowLeft"].includes(event.key)) next = (index - 1 + companies.length) % companies.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = companies.length - 1;
        else return;
        event.preventDefault();
        selectCompany(next);
        refs.current[next]?.focus();
        refs.current[next]?.scrollIntoView({ block: "nearest", inline: "nearest" });
      }}>{company}</button>)}
    </div>
    <div className="experience-panels">{companies.map((company, index) => <div key={company} role="tabpanel" id={`experience-panel-${index}`} aria-labelledby={`experience-tab-${index}`} hidden={active !== index} tabIndex={0}>
      {items.filter((experience) => experience.company === company).map((experience, roleIndex) => {
        const expanded = active === index && expandedRole === roleIndex;
        const contentId = `experience-role-${index}-${roleIndex}`;
        return <div className="experience-role" key={`${experience.role}-${roleIndex}`}>
          <h3><button className="experience-role-toggle" aria-expanded={expanded} aria-controls={contentId} onClick={() => setExpandedRole(expanded ? null : roleIndex)}>
            <span><span className="experience-role-title">{experience.role}</span><span className="experience-period">{experience.period}</span></span>
            <span className="experience-role-indicator" aria-hidden="true">{expanded ? "−" : "+"}</span>
          </button></h3>
          <div id={contentId} hidden={!expanded}><p className="experience-description">{experience.description}</p><ul className="triangle-list">{experience.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></div>
        </div>;
      })}
    </div>)}</div>
  </div>;
}

export function ProjectGrid({ projects, locale }: Readonly<{ projects: Project[]; locale: Locale }>) {
  const [expanded, setExpanded] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const featuredCount = 3;
  const cards = projects.slice(featuredCount, expanded ? undefined : featuredCount + 6);
  const labels = getContent(locale).homeSections;
  return <>
    <ul className="project-grid" id="project-list">{cards.map((project) => <li key={project.slug} className="project-card"><div className="card-top"><Icon name="folder" size={36} /><Link href={`/projetos/${project.slug}`} aria-label={`${labels.viewStudy} ${project.title}`}><Icon name="external" /></Link></div><h3><Link className="stretched-link" href={`/projetos/${project.slug}`}>{project.title}</Link></h3><p>{project.description}</p><ul className="tech-list">{project.technologies.map((tech) => <li key={tech}>{tech}</li>)}</ul></li>)}</ul>
    <div className="expand-control"><button ref={buttonRef} className="button" aria-expanded={expanded} aria-controls="project-list" onClick={() => {
      if (expanded) {
        // Keep the control visible when the preceding grid becomes shorter.
        setExpanded(false);
        requestAnimationFrame(() => buttonRef.current?.scrollIntoView({ block: "center", behavior: "instant" }));
      } else setExpanded(true);
    }}>{expanded ? labels.showLess : labels.showMore}</button>
      <output className="sr-only">{cards.length} {labels.visibleProjects}</output>
    </div>
  </>;
}

export function CopyEmail({ email, locale }: Readonly<{ email: string; locale: Locale }>) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");
  const labels = getContent(locale).homeSections;
  const messages = {
    idle: "",
    copied: locale === "pt" ? "Endereço copiado." : "Address copied.",
    error: `${labels.copyFailure} ${email}`,
  };
  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setState("copied"); }
    catch { setState("error"); }
  }
  return <div className="copy-email">
    <button onClick={copyEmail}>
      <Icon name={state === "copied" ? "check" : "copy"} size={15} />
      <span>{state === "copied" ? labels.emailCopied : labels.copyEmail}</span>
    </button>
    <output className="sr-only">{messages[state]}</output>
  </div>;
}

export function PrintButton({ label = "Imprimir / salvar PDF" }: Readonly<{ label?: string }>) {
  return <button className="button" onClick={() => globalThis.print()}><Icon name="download" size={17} />{label}</button>;
}
