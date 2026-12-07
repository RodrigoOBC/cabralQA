import { getContent } from "./localized-content";

export const profile = getContent("pt").site;

export type Project = {
  slug: string;
  title: string;
  description: string;
  technologies: string[];
  year: number;
  category: string;
  variant: "analytics" | "music" | "editorial";
};

export const projects: Project[] = [
  { slug: "orbita", title: "Órbita Analytics", description: "Uma visão mais clara do que importa. Um painel de métricas que transforma dados complexos em decisões simples, com filtros acessíveis e visualizações responsivas.", technologies: ["Next.js", "TypeScript", "Recharts"], year: 2026, category: "Produto digital", variant: "analytics" },
  { slug: "frequencia", title: "Frequência", description: "Um lugar para descobrir a próxima faixa favorita. Uma experiência musical com coleções, busca e uma interface que deixa o conteúdo falar mais alto.", technologies: ["React", "CSS", "Web Audio"], year: 2026, category: "Experiência interativa", variant: "music" },
  { slug: "entrelinhas", title: "Entrelinhas", description: "Um espaço tranquilo para boas histórias. Uma publicação independente com tipografia cuidadosa, leitura confortável e um sistema editorial flexível.", technologies: ["Next.js", "MDX", "Design system"], year: 2025, category: "Plataforma editorial", variant: "editorial" },
  { slug: "componentes-acessiveis", title: "Uma biblioteca que começa pela acessibilidade", description: "Componentes de interface com navegação por teclado, estados claros e documentação prática.", technologies: ["React", "ARIA", "Storybook"], year: 2026, category: "Design system", variant: "analytics" },
  { slug: "mapa-do-tempo", title: "Mapa do tempo", description: "Previsão do tempo com foco no que você precisa saber antes de sair de casa.", technologies: ["TypeScript", "API", "CSS Grid"], year: 2026, category: "Aplicação web", variant: "editorial" },
  { slug: "notas-soltas", title: "Notas soltas", description: "Um pequeno aplicativo para organizar ideias sem interromper o pensamento.", technologies: ["React", "Local storage"], year: 2025, category: "Ferramenta", variant: "editorial" },
  { slug: "paleta", title: "Paleta acessível", description: "Combinações de cores com verificação de contraste e exportação de tokens.", technologies: ["JavaScript", "WCAG", "CSS"], year: 2025, category: "Ferramenta", variant: "analytics" },
  { slug: "acervo", title: "Acervo de leituras", description: "Uma estante digital para acompanhar leituras e guardar descobertas.", technologies: ["Next.js", "TypeScript"], year: 2025, category: "Aplicação web", variant: "editorial" },
  { slug: "ritmo", title: "Ritmo de trabalho", description: "Um temporizador de foco com controles simples e respeito ao seu tempo.", technologies: ["React", "Web Audio"], year: 2025, category: "Experiência interativa", variant: "music" },
  { slug: "trilha", title: "Trilha de estudos", description: "Um mapa pessoal de aprendizado com objetivos pequenos e progresso visível.", technologies: ["TypeScript", "CSS Grid"], year: 2024, category: "Aplicação web", variant: "analytics" },
  { slug: "janela", title: "Janela de imagens", description: "Uma galeria experimental com carregamento progressivo e navegação por teclado.", technologies: ["React", "IntersectionObserver"], year: 2024, category: "Experimento", variant: "editorial" },
  { slug: "conversa", title: "Conversa de interface", description: "Padrões de microcopy para produtos que ajudam em vez de interromper.", technologies: ["Design", "Conteúdo"], year: 2024, category: "Estudo", variant: "editorial" },
  { slug: "sinais", title: "Sinais de performance", description: "Um laboratório para compreender o custo de cada decisão no frontend.", technologies: ["Web Vitals", "JavaScript"], year: 2024, category: "Experimento", variant: "analytics" },
  { slug: "latitude", title: "Latitude", description: "Uma página de viagens com roteiros leves, mapas e boas descobertas.", technologies: ["Next.js", "CSS"], year: 2023, category: "Website", variant: "editorial" },
  { slug: "intervalo", title: "Intervalo", description: "Pequenas pausas guiadas por uma interface sem distrações.", technologies: ["React", "CSS"], year: 2023, category: "Experimento", variant: "music" },
  { slug: "primeiro-portfolio", title: "Primeiro portfólio", description: "Um estudo de estrutura, hierarquia e identidade para a web.", technologies: ["HTML", "CSS", "JavaScript"], year: 2023, category: "Website", variant: "editorial" },
  { slug: "grade-fluida", title: "Grade fluida", description: "Explorações de layout responsivo com CSS moderno.", technologies: ["CSS Grid", "HTML"], year: 2022, category: "Experimento", variant: "analytics" },
];

// Liste as empresas e, dentro de cada empresa, os cargos do mais recente ao mais antigo.
export const experiences = [
  { company: "Radix", role: "Estagiario em qualidade de software", period: "2019 — presente", description: "Interfaces para produtos que precisam funcionar bem para pessoas diferentes.", bullets: ["Construção de interfaces responsivas com React e TypeScript.", "Colaboração entre design e desenvolvimento para criar componentes consistentes.", "Acessibilidade, testes e performance como parte do processo, não como acabamento."] },
  { company: "Radix", role: "Cargo de exemplo", period: "Período de exemplo", description: "Substitua este cargo e suas descrições por uma experiência real.", bullets: ["Adicione aqui uma responsabilidade ou conquista."] },
  { company: "Coletivo Norte", role: "Engenharia de interfaces", period: "2024 — 2025", description: "Um time pequeno, problemas interessantes e espaço para experimentar.", bullets: ["Criação de uma biblioteca compartilhada de componentes.", "Melhoria de jornadas e formulários a partir de testes de usabilidade.", "Documentação de decisões para facilitar a evolução do produto."] },
  { company: "Laboratório Web", role: "Desenvolvimento de produtos", period: "2023 — 2024", description: "Da primeira ideia ao protótipo navegável.", bullets: ["Prototipação de experiências e validação de soluções.", "Integração de APIs e tratamento de estados vazios e de erro.", "Testes de interfaces em diferentes tamanhos e formas de interação."] },
  { company: "Projetos livres", role: "Design e código", period: "2022 — 2023", description: "Aprender fazendo, compartilhando e refazendo.", bullets: ["Experimentos com tipografia, animação e layouts fluidos.", "Pequenas ferramentas para resolver necessidades do dia a dia.", "Registro dos aprendizados em artigos e exemplos práticos."] },
  { company: "Primeiros passos", role: "Aprendizado contínuo", period: "2021 — 2022", description: "O começo de uma curiosidade que continua até hoje.", bullets: ["Estudo das bases da web: HTML semântico, CSS e JavaScript.", "Exploração de ferramentas de design e controle de versão.", "Primeiras interfaces publicadas e revisadas com atenção aos detalhes."] },
];

export type ArticleSection = { heading: string; paragraphs: string[]; code?: string; language?: string };
export type Article = { slug: string; title: string; summary: string; date: string; tags: string[]; readTime: string; sections: ArticleSection[] };

export const articles: Article[] = [
  { slug: "interfaces-que-incluem", title: "Interfaces que incluem desde o começo", summary: "Acessibilidade não é uma etapa final. É um jeito melhor de tomar decisões.", date: "2026-05-18", tags: ["Acessibilidade", "CSS"], readTime: "4 min", sections: [
    { heading: "Antes do primeiro componente", paragraphs: ["Uma interface acessível começa com perguntas simples: o conteúdo faz sentido sem o visual? A ordem de leitura acompanha a intenção da página? Uma pessoa consegue realizar a mesma tarefa usando apenas o teclado?", "Essas perguntas ajudam a escolher os elementos certos antes de escrever estilos. Um botão executa uma ação. Um link leva a um destino. A aparência pode ser parecida, mas o comportamento precisa ser previsível."] },
    { heading: "O foco também faz parte do design", paragraphs: ["O indicador de foco é um ponto de referência. Removê-lo sem uma alternativa é como apagar a posição do cursor enquanto alguém digita.", "Um estilo compartilhado deixa os controles reconhecíveis. Em componentes com superfícies diferentes, vale conferir o contraste do contorno em cada contexto."], language: "CSS", code: ":focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 4px;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  html { scroll-behavior: auto; }\n}" },
    { heading: "Testar faz a diferença", paragraphs: ["Reserve alguns minutos para navegar sem o mouse, aumentar o zoom e experimentar o produto em uma tela pequena. Ferramentas automáticas ajudam, mas não substituem a experiência de percorrer a interface.", "O objetivo não é construir uma versão especial para algumas pessoas. É remover obstáculos da mesma experiência para todos."] },
  ] },
  { slug: "tokens-que-fazem-sentido", title: "Tokens que fazem sentido para o produto", summary: "Como transformar valores isolados em uma linguagem compartilhada de design.", date: "2026-04-09", tags: ["Design systems", "CSS"], readTime: "5 min", sections: [
    { heading: "Nomear a intenção", paragraphs: ["Uma cor não é apenas um código hexadecimal. Em um produto, ela pode indicar uma superfície, uma ação ou um estado. Tokens semânticos ajudam a registrar essa intenção sem prender o componente a uma aparência específica.", "É útil separar valores primitivos de decisões de uso. Assim, alterar uma paleta não exige revisar cada componente manualmente."] },
    { heading: "Uma estrutura pequena já ajuda", paragraphs: ["Não é necessário antecipar todas as necessidades. Comece com as decisões que já se repetem e mantenha os nomes próximos da linguagem do time."], language: "CSS", code: ":root {\n  --mint-400: #64ffda;\n  --navy-900: #0a192f;\n\n  --color-background: var(--navy-900);\n  --color-action: var(--mint-400);\n  --space-section: clamp(4rem, 8vw, 7rem);\n}" },
    { heading: "Documentar as exceções", paragraphs: ["Consistência não significa que todos os componentes devem ser iguais. Uma exceção bem explicada é mais útil que uma regra aplicada sem contexto.", "Revise os tokens junto com as interfaces. O sistema deve acompanhar o produto, não se tornar uma coleção de possibilidades sem uso."] },
  ] },
  { slug: "performance-no-cotidiano", title: "Performance nas pequenas decisões", summary: "Imagens, fontes e JavaScript: o que vale observar antes de otimizar tudo.", date: "2026-03-22", tags: ["Performance", "JavaScript"], readTime: "3 min", sections: [
    { heading: "Medir antes de mudar", paragraphs: ["Otimizar sem entender o problema costuma trocar uma complexidade por outra. Comece observando o carregamento em uma conexão limitada e identifique quando o conteúdo principal realmente fica disponível.", "Uma imagem grande, uma fonte bloqueante ou um componente desnecessário podem ter mais impacto que uma pequena função chamada muitas vezes."] },
    { heading: "Reservar espaço é cuidar da leitura", paragraphs: ["Defina dimensões ou proporções para imagens e elementos carregados depois. Isso evita que o conteúdo mude de posição justamente quando alguém começa a interagir."], language: "CSS", code: ".project-preview {\n  aspect-ratio: 16 / 10;\n  overflow: hidden;\n}\n\n.project-preview img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}" },
    { heading: "Menos código, menos trabalho", paragraphs: ["Prefira recursos nativos quando eles resolvem o problema. Nem toda interação precisa de uma biblioteca, e nem toda página precisa executar código no cliente.", "O melhor ganho de performance costuma ser uma decisão que também simplifica a manutenção."] },
  ] },
  { slug: "componentes-previsiveis", title: "Componentes pequenos, comportamentos previsíveis", summary: "Um bom componente explica seu estado e não surpreende quem está usando.", date: "2026-02-14", tags: ["React", "JavaScript"], readTime: "4 min", sections: [
    { heading: "Comece pelo comportamento", paragraphs: ["Antes de desenhar uma API de componente, liste as ações disponíveis e o que muda depois de cada uma. Isso ajuda a perceber quando dois elementos visualmente parecidos têm responsabilidades diferentes.", "Uma aba troca um painel. Uma navegação muda de destino. Separar essas intenções melhora tanto a implementação quanto o uso por tecnologias assistivas."] },
    { heading: "O estado precisa ser observável", paragraphs: ["Um botão que expande conteúdo deve informar se está aberto e qual região controla. O nome e os atributos devem continuar coerentes depois da interação."], language: "TSX", code: "<button\n  aria-expanded={expanded}\n  aria-controls=\"project-list\"\n  onClick={() => setExpanded(!expanded)}\n>\n  {expanded ? 'Mostrar menos' : 'Mostrar mais'}\n</button>" },
    { heading: "Compor em vez de prever tudo", paragraphs: ["Componentes menores são mais fáceis de combinar, testar e descartar. Não é necessário criar uma opção para cada diferença que ainda não existe.", "Observe os usos reais, extraia padrões e preserve a possibilidade de mudanças. Uma interface consistente também precisa ser flexível."] },
  ] },
];

export const tagSlug = (tag: string) => tag.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, "-");
export const tags = [...new Set(articles.flatMap((article) => article.tags))].sort((a, b) => a.localeCompare(b, "pt-BR"));
export const dateLabel = (date: string) => new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
