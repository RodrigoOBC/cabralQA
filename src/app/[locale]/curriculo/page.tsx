import type { Metadata } from "next";
import Link from "@/components/localized-link";
import { experiences, profile } from "@/lib/content";
import { PrintButton } from "@/components/portfolio-interactions";
import { Icon } from "@/components/icon";

export const metadata: Metadata = { title: "Currículo demonstrativo" };

export default function Resume() {
  return <main id="conteudo" className="inner-main resume-main"><div className="resume-toolbar"><Link className="back-link" href="/"><Icon name="back" size={17} />Voltar ao início</Link><PrintButton /></div><header className="page-heading"><p className="eyebrow">Modelo para personalizar</p><h1>{profile.name}.</h1><p>Desenvolvimento frontend & design de interfaces</p></header><p className="notice">Este currículo é inteiramente demonstrativo. Substitua as experiências, habilidades e o contato pelos seus dados antes de compartilhar.</p><section className="resume-section"><h2>Sobre</h2><p>{profile.description} Interesse em produtos que unem clareza, cuidado visual e boas experiências para pessoas diferentes.</p></section><section className="resume-section"><h2>Experiências ilustrativas</h2>{experiences.map((experience, index) => <article key={`${experience.company}-${index}`}><div className="resume-role"><h3>{experience.role}</h3><span>{experience.period}</span></div><p className="accent">{experience.company}</p><ul>{experience.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></article>)}</section><section className="resume-section"><h2>Habilidades</h2><p>HTML semântico, CSS, JavaScript, TypeScript, React, Next.js, acessibilidade, testes de interfaces e sistemas de design.</p></section><section className="resume-section"><h2>Contato de exemplo</h2><a href={`mailto:${profile.email}`} className="inline-link">{profile.email}</a></section></main>;
}
