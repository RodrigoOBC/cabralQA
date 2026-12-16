import Link from "@/components/localized-link";
import Image from "next/image";
import { AboutArt } from "@/components/project-art";
import { ExperienceTabs, CopyEmail } from "@/components/portfolio-interactions";
import { BlogPreview } from "@/components/blog";
import { Icon } from "@/components/icon";
import { getContent } from "@/lib/localized-content";
import { isLocale } from "@/lib/i18n";
import { getPortfolioContent } from "@/content/portfolio";
import { education } from "@/content/education";
import { EducationContent } from "@/components/education-section";
import { getFeaturedRepositories } from "@/content/featured-repositories";
import { getOtherRepositories } from "@/content/other-repositories";
import { blogEnabled } from "@/lib/feature-flags";
import { notFound } from "next/navigation";


function SectionHeading({ number, children, id }: Readonly<{ number: string; children: React.ReactNode; id: string }>) {
  return <h2 className="numbered-heading" id={id}><span aria-hidden="true">{number}.</span>{children}<i aria-hidden="true" /></h2>;
}

export default async function Home({ params }: Readonly<{ params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { home, homeSections: labels } = getContent(locale);
  const { profile, experiences, articles } = getPortfolioContent(locale);
  const repositories = getFeaturedRepositories(locale);
  const otherRepositories = [...repositories, ...getOtherRepositories(locale)];
  const repositoryLabels = getContent(locale).repositories;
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
        </a>, com foco em{" "}
        <span className="accent">
          automação de testes, engenharia de qualidade e inteligência artificial
        </span>, liderando iniciativas que buscam tornar o desenvolvimento
        de software mais eficiente, confiável e escalável.
      </p>

      <p>
        Também gosto de compartilhar conhecimento com a comunidade,
        desenvolvendo padrões e frameworks de automação de testes
        que disponibilizo no{" "}
        <a href="https://github.com/RodrigoOBC" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>{" "}
        e publicando artigos técnicos no{" "}
        <a href="https://medium.com/@rodrigo.oliveiracabral" target="_blank" rel="noopener noreferrer">
          Medium
        </a>{" "}
        sobre automação, ferramentas e boas práticas de qualidade
        de software.
      </p>
    </> : <>
      <p>Hi! My name is Rodrigo Cabral. I have a degree in Computer Science and an MBA in IT Project Management, and I&apos;m passionate about technology and software quality. My QA journey began in 2019, when I discovered how test automation could transform the way software is developed.</p>
      <p>I currently work as a QA Tech Lead at{" "}<a href="https://www.radixeng.com/" target="_blank" rel="noopener noreferrer">Radix Engenharia e Software</a>, focusing on{" "}<span className="accent">test automation, quality engineering and artificial intelligence</span>, leading initiatives to make software development more efficient, reliable and scalable.</p>
      <p>I also enjoy sharing knowledge with the community by developing test automation standards and frameworks that I share on{" "}<a href="https://github.com/RodrigoOBC" target="_blank" rel="noopener noreferrer">GitHub</a>{" "}and publishing technical articles on{" "}<a href="https://medium.com/@rodrigo.oliveiracabral" target="_blank" rel="noopener noreferrer">Medium</a>{" "}about automation, tools and software quality best practices.</p>
    </>}
    <p>{labels.skills}</p><ul className="skills-list">{["JavaScript", "TypeScript", "Playwright", "Cypress", "Selenium", "K6"].map((skill) => <li key={skill}>{skill}</li>)}</ul></div><AboutArt locale={locale} /></div></section>

    <section id="experiencia" className="section experience-section" aria-labelledby="experience-heading"><SectionHeading number="02" id="experience-heading">{labels.experience}</SectionHeading><ExperienceTabs items={experiences} label={locale === "pt" ? "Experiências profissionais" : "Professional experience"} /></section>

    <section id="formacao" className="section education-section" aria-labelledby="education-heading"><SectionHeading number="03" id="education-heading">{getContent(locale).education.heading}</SectionHeading><EducationContent items={education[locale]} locale={locale} /></section>

    <section id="projetos" className="section featured-section" aria-labelledby="projects-heading">
      <SectionHeading number="04" id="projects-heading">{labels.projects}</SectionHeading>
      <p className="section-disclaimer">{repositoryLabels.intro}</p>
      <div className="featured-list">{repositories.map((repository, index) => <article key={repository.name} className={`featured-project ${index % 2 ? "is-reversed" : ""}`}>
        {repository.image ? <div className="featured-visual repository-preview" aria-hidden="true">
          <Image src={repository.image} alt="" fill sizes="(max-width: 768px) 100vw, 650px" />
        </div> : <div className="featured-visual repository-art" aria-hidden="true">
          <div className="repository-window">
            <div className="repository-toolbar"><span /><span /><span /><small>github.com / RodrigoOBC</small></div>
            <div className="repository-art-content"><span className="repository-symbol">&lt;/&gt;</span><p>{repository.visualLabel}</p><strong>{repository.name}</strong></div>
          </div>
        </div>}
        <div className="featured-copy"><p className="eyebrow">{labels.featured}</p><h3>{repository.name}</h3><div className="featured-description"><p>{repository.description}</p></div><ul className="tech-list">{repository.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul><a className="project-case-link" href={repository.url} target="_blank" rel="noopener noreferrer">{repositoryLabels.open}<span className="sr-only"> {repository.name} {repositoryLabels.newTab}</span> <Icon name="external" size={17} /></a></div>
      </article>)}</div>
    </section>

    <section className="section other-projects" aria-labelledby="other-heading">
      <h2 id="other-heading">{labels.other}</h2>
      <Link href="/arquivo" className="inline-link">{repositoryLabels.demoArchive}</Link>
      <ul className="project-grid" id="project-list">{otherRepositories.map((repository) => <li key={repository.name} className="project-card">
        <div className="card-top"><Icon name="folder" size={36} /><Icon name="github" /></div>
        <h3><a className="stretched-link" href={repository.url} target="_blank" rel="noopener noreferrer">{repository.name}<span className="sr-only"> {repositoryLabels.newTab}</span></a></h3>
        <p>{repository.description}</p>
        <ul className="tech-list">{repository.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
      </li>)}</ul>
    </section>

    {blogEnabled && <BlogPreview articles={articles} locale={locale} />}

    <section id="contato" className="section contact-section" aria-labelledby="contact-heading"><p className="eyebrow"><span aria-hidden="true">05.</span> {labels.contactEyebrow}</p><h2 id="contact-heading">{labels.contactHeading}</h2><p>{labels.contactText}</p><a className="button" href={`mailto:${profile.email}`}>{labels.sayHello} <Icon name="mail" size={18} /></a><CopyEmail email={profile.email} locale={locale} /></section>
  </main>;
}
