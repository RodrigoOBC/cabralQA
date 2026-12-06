import type { Metadata } from "next";
import Link from "@/components/localized-link";
import { projects } from "@/lib/content";
import { Icon } from "@/components/icon";

export const metadata: Metadata = { title: "Arquivo de projetos", description: "Uma coleção de estudos e projetos demonstrativos de interfaces para a web." };

export default function Archive() {
  return <main id="conteudo" className="inner-main archive-main"><Link className="back-link" href="/#projetos"><Icon name="back" size={17} />Voltar aos projetos</Link><header className="page-heading"><h1>Arquivo.</h1><p>Experimentos, ideias e pequenos passos.</p></header><p className="archive-intro">Uma coleção de estudos conceituais. Cada projeto é um ponto de partida para explorar uma forma diferente de construir para a web.</p><div className="archive-table-wrapper"><table className="archive-table"><caption className="sr-only">Projetos demonstrativos, do mais recente ao mais antigo</caption><thead><tr><th scope="col">Ano</th><th scope="col">Projeto</th><th scope="col" className="archive-category">Categoria</th><th scope="col" className="archive-tech">Tecnologias sugeridas</th><th scope="col"><span className="sr-only">Abrir estudo</span></th></tr></thead><tbody>{projects.map((project) => <tr key={project.slug}><td className="archive-year">{project.year}</td><td className="archive-title"><Link href={`/projetos/${project.slug}`}>{project.title}</Link><details className="archive-details"><summary>Detalhes</summary><p>{project.category}</p><p>{project.technologies.join(" / ")}</p></details></td><td className="archive-category">{project.category}</td><td className="archive-tech">{project.technologies.join(" / ")}</td><td><Link className="archive-open" href={`/projetos/${project.slug}`} aria-label={`Abrir estudo ${project.title}`}><Icon name="external" size={18} /></Link></td></tr>)}</tbody></table></div><p className="demo-note">Todos os projetos são fictícios e não representam clientes reais.</p></main>;
}
