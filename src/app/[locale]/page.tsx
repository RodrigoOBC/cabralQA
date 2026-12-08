import Link from "@/components/localized-link";
import { AboutArt, ProjectArt } from "@/components/project-art";
import { ExperienceTabs, ProjectGrid, CopyEmail } from "@/components/portfolio-interactions";
import { BlogPreview } from "@/components/blog";
import { Icon } from "@/components/icon";
import { getContent } from "@/lib/localized-content";
import { isLocale } from "@/lib/i18n";
import { getPortfolioContent } from "@/content/portfolio";
import { education } from "@/content/education";
import { EducationContent } from "@/components/education-section";
import { notFound } from "next/navigation";

function SectionHeading({ number, children, id }: { number: string; children: React.ReactNode; id: string }) {
  return <h2 className="numbered-heading" id={id}><span aria-hidden="true">{number}.</span>{children}<i aria-hidden="true" /></h2>;
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { home, homeSections: labels } = getContent(locale);
  const { profile, projects, experiences, articles } = getPortfolioContent(locale);
  return <main id="conteudo" className="home-main">
    <section className="hero section" aria-labelledby="hero-heading"><div className="hero-content"><p className="hero-intro">{home.intro}</p><h1 id="hero-heading">{profile.name}.</h1><p className="hero-statement">{home.headline}</p><p className="hero-description">{home.description}</p><Link href="#projetos" className="button hero-action">{home.action} <Icon name="arrow" size={18} /></Link></div><div className="hero-bottom"><span className="hero-status"><i />{labels.status}</span><Link href="#sobre" className="scroll-cue" aria-label={labels.scrollLabel}><span>{labels.scroll}</span><span aria-hidden="true">↓</span></Link></div></section>

    <section id="sobre" className="section about-section" aria-labelledby="about-heading"><SectionHeading number="01" id="about-heading">{labels.about}</SectionHeading><div className="about-grid"><div className="about-copy">
    {locale === "pt" ? <>
    <p>
       Olá! Meu nome é Rodrigo Cabral, sou formado em Ciência da
  Computação, com MBA em Gestão de Projetos de TI, e apaixonado
  por tecnologia e qualidade de software. Minha jornada na área
  de QA começou em 2019, quando descobri como a automação de
  testes poderia transformar a maneira de desenvolver software.
      </p>

      <p>
        Atualmente, atuo como QA Tech Lead na{" "}
        <a href="https://www.radixeng.com/" target="_blank" rel="noopener noreferrer">
          Radix Engenharia e Software
        </a>
        , com foco em{" "}
        <span className="accent">
          automação de testes, engenharia de qualidade e inteligência artificial
        </span>
        , liderando iniciativas que buscam tornar o desenvolvimento
        de software mais eficiente, confiável e escalável.
      </p>

      <p>
        Também gosto de compartilhar conhecimento com a comunidade,
        desenvolvendo padrões e frameworks de automação de testes
        que disponibilizo no{" "}
        <a href="GITHUB_PROFILE_URL" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>{" "}
        e publicando artigos técnicos no{" "}
        <a href="MEDIUM_PROFILE_URL" target="_blank" rel="noopener noreferrer">
          Medium
        </a>{" "}
        sobre automação, ferramentas e boas práticas de qualidade
        de software.
      </p>
    </> : <p>{labels.aboutPlaceholder}</p>}
    <p>{labels.skills}</p><ul className="skills-list">{["JavaScript", "TypeScript", "Playwright", "Cypress", "Selenium", "K6"].map((skill) => <li key={skill}>{skill}</li>)}</ul><p className="demo-note">{labels.aboutNote}</p></div><AboutArt locale={locale} /></div></section>

    <section id="experiencia" className="section experience-section" aria-labelledby="experience-heading"><SectionHeading number="02" id="experience-heading">{labels.experience}</SectionHeading><p className="section-disclaimer">{labels.experienceNote}</p><ExperienceTabs items={experiences} label={labels.experienceLabel} /></section>

    <section id="formacao" className="section education-section" aria-labelledby="education-heading"><SectionHeading number="03" id="education-heading">{getContent(locale).education.heading}</SectionHeading><EducationContent items={education[locale]} locale={locale} /></section>

    <section id="projetos" className="section featured-section" aria-labelledby="projects-heading"><SectionHeading number="04" id="projects-heading">{labels.projects}</SectionHeading><p className="section-disclaimer">{labels.projectsNote}</p><div className="featured-list">{projects.slice(0, 3).map((project, index) => <article key={project.slug} className={`featured-project ${index % 2 ? "is-reversed" : ""}`}><Link href={`/projetos/${project.slug}`} className="featured-visual" aria-label={`${labels.viewProject} ${project.title}`}><ProjectArt variant={project.variant} locale={locale} /></Link><div className="featured-copy"><p className="eyebrow">{labels.featured}</p><h3><Link href={`/projetos/${project.slug}`}>{project.title}</Link></h3><div className="featured-description"><p>{project.description}</p></div><ul className="tech-list">{project.technologies.map((tech) => <li key={tech}>{tech}</li>)}</ul><Link className="project-case-link" href={`/projetos/${project.slug}`}>{labels.exploreProject} <Icon name="external" size={17} /></Link></div></article>)}</div></section>

    <section className="section other-projects" aria-labelledby="other-heading"><h2 id="other-heading">{labels.other}</h2><Link href="/arquivo" className="inline-link">{labels.archive}</Link><ProjectGrid projects={projects} locale={locale} /></section>

    <BlogPreview articles={articles} locale={locale} />

    <section id="contato" className="section contact-section" aria-labelledby="contact-heading"><p className="eyebrow"><span aria-hidden="true">05.</span> {labels.contactEyebrow}</p><h2 id="contact-heading">{labels.contactHeading}</h2><p>{labels.contactText}</p><a className="button" href={`mailto:${profile.email}`}>{labels.sayHello} <Icon name="mail" size={18} /></a><CopyEmail email={profile.email} locale={locale} /><p className="demo-note">{labels.sampleAddress} {profile.email}</p></section>
  </main>;
}
