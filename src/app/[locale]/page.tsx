import Link from "@/components/localized-link";
import { AboutArt, ProjectArt } from "@/components/project-art";
import { ExperienceTabs, ProjectGrid, CopyEmail } from "@/components/portfolio-interactions";
import { BlogPreview } from "@/components/blog";
import { Icon } from "@/components/icon";
import { getContent } from "@/lib/localized-content";
import { isLocale } from "@/lib/i18n";
import { getPortfolioContent } from "@/content/portfolio";
import { notFound } from "next/navigation";

function SectionHeading({ number, children, id }: { number: string; children: React.ReactNode; id: string }) {
  return <h2 className="numbered-heading" id={id}><span aria-hidden="true">{number}.</span>{children}<i aria-hidden="true" /></h2>;
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { home } = getContent(locale);
  const { profile, projects } = getPortfolioContent(locale);
  return <main id="conteudo" className="home-main">
    <section className="hero section" aria-labelledby="hero-heading"><div className="hero-content"><p className="hero-intro">{home.intro}</p><h1 id="hero-heading">{profile.name}.</h1><p className="hero-statement">{home.headline}</p><p className="hero-description">{home.description}</p><Link href="#projetos" className="button hero-action">{home.action} <Icon name="arrow" size={18} /></Link></div><div className="hero-bottom"><span className="hero-status"><i />Design com intenção. Código com cuidado.</span><Link href="#sobre" className="scroll-cue" aria-label="Ir para a seção sobre"><span>Continue explorando</span><span aria-hidden="true">↓</span></Link></div></section>

    <section id="sobre" className="section about-section" aria-labelledby="about-heading"><SectionHeading number="01" id="about-heading">Um pouco sobre mim</SectionHeading><div className="about-grid"><div className="about-copy"><p>Gosto de entender como as coisas funcionam — e de descobrir como elas podem funcionar melhor.</p><p>Foi essa curiosidade que me trouxe para o desenvolvimento web. Desde então, venho conectando <span className="accent">pensamento visual e código</span> para criar experiências simples de usar e agradáveis de explorar.</p><p>Acredito que os melhores produtos nascem da atenção aos detalhes: uma interação que faz sentido, um texto que orienta, uma página que funciona para todas as pessoas.</p><p>Algumas ferramentas que fazem parte do meu dia a dia:</p><ul className="skills-list">{["JavaScript (ES6+)", "TypeScript", "React", "Next.js", "HTML & CSS", "Figma"].map((skill) => <li key={skill}>{skill}</li>)}</ul><p className="demo-note">Uma apresentação provisória. A próxima história aqui pode ser a sua.</p></div><AboutArt /></div></section>

    <section id="experiencia" className="section experience-section" aria-labelledby="experience-heading"><SectionHeading number="02" id="experience-heading">Por onde passei</SectionHeading><p className="section-disclaimer">Trajetória ilustrativa para demonstrar o layout.</p><ExperienceTabs /></section>

    <section id="projetos" className="section featured-section" aria-labelledby="projects-heading"><SectionHeading number="03" id="projects-heading">Ideias que viraram projetos</SectionHeading><p className="section-disclaimer">Estudos conceituais com ilustrações originais.</p><div className="featured-list">{projects.slice(0, 3).map((project, index) => <article key={project.slug} className={`featured-project ${index % 2 ? "is-reversed" : ""}`}><Link href={`/projetos/${project.slug}`} className="featured-visual" aria-label={`Conhecer o projeto ${project.title}`}><ProjectArt variant={project.variant} /></Link><div className="featured-copy"><p className="eyebrow">Projeto em destaque</p><h3><Link href={`/projetos/${project.slug}`}>{project.title}</Link></h3><div className="featured-description"><p>{project.description}</p></div><ul className="tech-list">{project.technologies.map((tech) => <li key={tech}>{tech}</li>)}</ul><Link className="project-case-link" href={`/projetos/${project.slug}`}>Explorar projeto <Icon name="external" size={17} /></Link></div></article>)}</div></section>

    <section className="section other-projects" aria-labelledby="other-heading"><h2 id="other-heading">Outras coisas que construí</h2><Link href="/arquivo" className="inline-link">ver todos os projetos no arquivo</Link><ProjectGrid /></section>

    <BlogPreview />

    <section id="contato" className="section contact-section" aria-labelledby="contact-heading"><p className="eyebrow"><span aria-hidden="true">04.</span> E a próxima ideia?</p><h2 id="contact-heading">Vamos conversar.</h2><p>Um projeto em mente, uma pergunta ou só uma boa conversa sobre a web? Toda conexão começa com um olá.</p><a className="button" href={`mailto:${profile.email}`}>Diga olá <Icon name="mail" size={18} /></a><CopyEmail /><p className="demo-note">Endereço demonstrativo: {profile.email}</p></section>
  </main>;
}
