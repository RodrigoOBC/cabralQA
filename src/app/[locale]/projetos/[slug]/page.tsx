import type { Metadata } from "next";
import Link from "@/components/localized-link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/content";
import { ProjectArt } from "@/components/project-art";
import { Icon } from "@/components/icon";

export function generateStaticParams() { return projects.map((project) => ({ slug: project.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return { title: project?.title ?? "Projeto não encontrado", description: project?.description };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return <main id="conteudo" className="inner-main case-main"><Link className="back-link" href="/arquivo"><Icon name="back" size={17} />Todos os projetos</Link><header className="page-heading case-heading"><p className="eyebrow">Estudo conceitual / {project.year}</p><h1>{project.title}</h1><p>{project.description}</p></header><div className="case-preview"><ProjectArt variant={project.variant} /></div><div className="case-details"><aside><h2>Em poucas palavras</h2><dl><dt>Categoria</dt><dd>{project.category}</dd><dt>Tecnologias sugeridas</dt><dd>{project.technologies.join(", ")}</dd><dt>Natureza</dt><dd>Projeto demonstrativo, sem cliente real</dd></dl></aside><div><section><h2>O conceito</h2><p>{project.description}</p><p>Este estudo explora como uma interface pode organizar informações e tornar a próxima ação evidente. O visual acima é uma ilustração original de produto, não uma aplicação conectada a dados reais.</p></section><section><h2>Decisões de interface</h2><p>Hierarquia tipográfica clara, espaçamento consistente e contraste confortável ajudam a encontrar o que importa. A estrutura considera telas pequenas desde o início e não depende apenas de efeitos de hover.</p><p>Na implementação de um produto real, a navegação por teclado, os estados vazios, os erros e o carregamento receberiam o mesmo cuidado que a tela principal.</p></section><section><h2>O próximo passo</h2><p>Transformar o conceito em um protótipo testável, ouvir pessoas e revisar as decisões. Este espaço pode receber seu processo, os resultados do seu trabalho e links reais quando o portfólio for personalizado.</p></section></div></div><Link className="next-project text-link" href={`/projetos/${next.slug}`}>Próximo estudo: {next.title} <Icon name="arrow" /></Link></main>;
}
