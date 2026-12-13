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
  {
    company: "Radix",
    role: "Líder Técnico em Qualidade de Software",
    period: "2024 — presente",
    description: "Arquitetura de qualidade, confiabilidade em escala e alinhamento estratégico entre engenharia e negócio.",
    bullets: [
      "Consolidei minha visão de arquitetura projetando e evoluindo frameworks escaláveis com Playwright, Cypress e K6 para E2E, API e performance.",
      "Assumi a frente estratégica de confiabilidade, liderando iniciativas que eliminaram gargalos de regressão e testes instáveis (flaky tests) para acelerar releases.",
      "Conectei a engenharia de qualidade aos objetivos de negócio, atuando lado a lado com lideranças técnicas, produto e stakeholders."
    ]
  },
  {
    company: "Radix",
    role: "Engenheiro de Qualidade de Software SR",
    period: "2023 — 2024",
    description: "Especialização técnica em performance, testes de contrato e disseminação de cultura ágil de qualidade.",
    bullets: [
      "Elevei a maturidade técnica dos times ao implementar testes automatizados de performance com K6 diretamente nas pipelines de CI/CD.",
      "Introduzi práticas modernas de arquitetura de testes, liderando a adoção de Playwright e testes de contrato com Pact.",
      "Estruturei cenários em BDD que aproximaram QA, produto e engenharia, transformando requisitos em validações claras e colaborativas."
    ]
  },
  {
    company: "Radix",
    role: "Engenheiro de Qualidade de Software PL",
    period: "2022 — 2023",
    description: "Expansão do domínio técnico em automação web/API, estruturação de frameworks e integração contínua.",
    bullets: [
      "Expandi meu domínio técnico automatizando fluxos complexos de web e API com Playwright, Selenium e Cypress.",
      "Dei o salto de executor para construtor, aprimorando a arquitetura e a manutenibilidade dos frameworks de automação existentes.",
      "Passei a integrar e otimizar suítes automatizadas nas pipelines de CI/CD, garantindo feedback rápido a cada entrega."
    ]
  },
  {
    company: "Radix",
    role: "Engenheiro de Qualidade de Software JR",
    period: "2020 — 2022",
    description: "Transição da validação manual para a autonomia em automação E2E e planejamento de entregas.",
    bullets: [
      "Evoluí da validação manual para a automação, criando e executando cenários E2E que reduziram o esforço repetitivo do time.",
      "Ganhei autonomia no ciclo de qualidade, apoiando o planejamento de testes e garantindo a estabilidade das entregas.",
      "Colaborei ativamente com desenvolvedores e QAs para expandir a cobertura automatizada dos produtos."
    ]
  },
  {
    company: "Radix",
    role: "Estagiário de Qualidade de Software",
    period: "2019 — 2020",
    description: "Construção da base em engenharia de testes e primeiros passos com automação de API e BDD.",
    bullets: [
      "Construí minha base sólida em engenharia de qualidade elaborando planos de teste abrangentes para validações funcionais, de integração e sistema.",
      "Iniciei minha jornada em automação desenvolvendo testes de API e cenários em BDD com Gauge.",
      "Ajudei a acelerar os ciclos de feedback iniciais do time, transformando especificações funcionais em scripts executáveis."
    ]
  },
  {
    company: "MOBI2BUY",
    role: "Estagiário de Ciências de Dados",
    period: "2018",
    description: "O ponto de partida em programação e automação: manipulação de dados em nuvem, SQL e scripts para eliminar tarefas repetitivas.",
    bullets: [
      "Desenvolvi minhas primeiras automações de rotinas operacionais utilizando Python e R, despertando o foco em eficiência e eliminação de processos manuais.",
      "Estruturei e otimizei consultas SQL em bancos relacionais e analíticos (PostgreSQL e AWS Redshift) para extração e validação de dados.",
      "Construí rotinas automatizadas de integração e movimentação de dados em nuvem conectando Python e R ao AWS S3."
    ]
  }
];

export type ArticleSection = { heading: string; paragraphs: string[]; code?: string; language?: string };
type ArticleInfo = { slug: string; title: string; summary: string; date: string; tags: string[] };
export type BlogArticle = ArticleInfo & { source: "blog"; readTime: string; sections: ArticleSection[] };
type ExternalArticle = ArticleInfo & { source: "medium" | "devto"; url: `https://${"medium.com" | "dev.to"}/${string}` };
export type Article = BlogArticle | ExternalArticle;

export const externalArticles: (ExternalArticle & { en: Partial<Pick<ExternalArticle, "title" | "summary" | "date" | "url">> })[] = [
  {
    source: "medium",
    slug: "playwright-cli-ia",
    title: "Playwright com TypeScript: será que a IA veio para ajudar? Playwright-CLI?",
    summary: "Coloquei a IA e o Playwright CLI à prova ao automatizar os fluxos de funcionários e cargos do OrangeHRM.",
    date: "2026-02-24",
    tags: ["Playwright", "TypeScript"],
    url: "https://medium.com/@rodrigo.oliveiracabral/playwright-com-typescript-ser%C3%A1-que-a-ia-veio-para-ajudar-playwright-cli-9f6001030a3c",
    en: {
      title: "Playwright with TypeScript: Is AI really here to help? Playwright-cli?",
      summary: "I put AI and Playwright CLI to the test while automating employee and job title workflows in OrangeHRM.",
      date: "2026-03-03",
      url: "https://medium.com/@rodrigo.oliveiracabral/playwright-with-typescript-is-ai-really-here-to-help-playwright-cli-0a70b943404b",
    },
  },
  {
    source: "devto",
    slug: "playwright-typescript-framework",
    title: "Playwright with TypeScript: Building an Automation Framework (Part 1)",
    summary: "Como estruturar um projeto de automação com Playwright, TypeScript e Component Page Object Model. Artigo em inglês.",
    date: "2025-11-05",
    tags: ["Playwright", "TypeScript"],
    url: "https://dev.to/rodrigoobc/playwright-com-typescript-construindo-um-framework-de-automacao-parte-1-3k3h",
    en: { summary: "How to structure a test automation project with Playwright, TypeScript and the Component Page Object Model." },
  },
];

export const blogArticles: BlogArticle[] = [
  {
    source: "blog",
    slug: "interfaces-que-incluem", title: "Interfaces que incluem desde o começo", summary: "Acessibilidade não é uma etapa final. É um jeito melhor de tomar decisões.", date: "2026-05-18", tags: ["Acessibilidade", "CSS"], readTime: "4 min", sections: [
      { heading: "Antes do primeiro componente", paragraphs: ["Uma interface acessível começa com perguntas simples: o conteúdo faz sentido sem o visual? A ordem de leitura acompanha a intenção da página? Uma pessoa consegue realizar a mesma tarefa usando apenas o teclado?", "Essas perguntas ajudam a escolher os elementos certos antes de escrever estilos. Um botão executa uma ação. Um link leva a um destino. A aparência pode ser parecida, mas o comportamento precisa ser previsível."] },
      { heading: "O foco também faz parte do design", paragraphs: ["O indicador de foco é um ponto de referência. Removê-lo sem uma alternativa é como apagar a posição do cursor enquanto alguém digita.", "Um estilo compartilhado deixa os controles reconhecíveis. Em componentes com superfícies diferentes, vale conferir o contraste do contorno em cada contexto."], language: "CSS", code: ":focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 4px;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  html { scroll-behavior: auto; }\n}" },
      { heading: "Testar faz a diferença", paragraphs: ["Reserve alguns minutos para navegar sem o mouse, aumentar o zoom e experimentar o produto em uma tela pequena. Ferramentas automáticas ajudam, mas não substituem a experiência de percorrer a interface.", "O objetivo não é construir uma versão especial para algumas pessoas. É remover obstáculos da mesma experiência para todos."] },
    ]
  },
  {
    source: "blog",
    slug: "tokens-que-fazem-sentido", title: "Tokens que fazem sentido para o produto", summary: "Como transformar valores isolados em uma linguagem compartilhada de design.", date: "2026-04-09", tags: ["Design systems", "CSS"], readTime: "5 min", sections: [
      { heading: "Nomear a intenção", paragraphs: ["Uma cor não é apenas um código hexadecimal. Em um produto, ela pode indicar uma superfície, uma ação ou um estado. Tokens semânticos ajudam a registrar essa intenção sem prender o componente a uma aparência específica.", "É útil separar valores primitivos de decisões de uso. Assim, alterar uma paleta não exige revisar cada componente manualmente."] },
      { heading: "Uma estrutura pequena já ajuda", paragraphs: ["Não é necessário antecipar todas as necessidades. Comece com as decisões que já se repetem e mantenha os nomes próximos da linguagem do time."], language: "CSS", code: ":root {\n  --mint-400: #64ffda;\n  --navy-900: #0a192f;\n\n  --color-background: var(--navy-900);\n  --color-action: var(--mint-400);\n  --space-section: clamp(4rem, 8vw, 7rem);\n}" },
      { heading: "Documentar as exceções", paragraphs: ["Consistência não significa que todos os componentes devem ser iguais. Uma exceção bem explicada é mais útil que uma regra aplicada sem contexto.", "Revise os tokens junto com as interfaces. O sistema deve acompanhar o produto, não se tornar uma coleção de possibilidades sem uso."] },
    ]
  },
  {
    source: "blog",
    slug: "performance-no-cotidiano", title: "Performance nas pequenas decisões", summary: "Imagens, fontes e JavaScript: o que vale observar antes de otimizar tudo.", date: "2026-03-22", tags: ["Performance", "JavaScript"], readTime: "3 min", sections: [
      { heading: "Medir antes de mudar", paragraphs: ["Otimizar sem entender o problema costuma trocar uma complexidade por outra. Comece observando o carregamento em uma conexão limitada e identifique quando o conteúdo principal realmente fica disponível.", "Uma imagem grande, uma fonte bloqueante ou um componente desnecessário podem ter mais impacto que uma pequena função chamada muitas vezes."] },
      { heading: "Reservar espaço é cuidar da leitura", paragraphs: ["Defina dimensões ou proporções para imagens e elementos carregados depois. Isso evita que o conteúdo mude de posição justamente quando alguém começa a interagir."], language: "CSS", code: ".project-preview {\n  aspect-ratio: 16 / 10;\n  overflow: hidden;\n}\n\n.project-preview img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}" },
      { heading: "Menos código, menos trabalho", paragraphs: ["Prefira recursos nativos quando eles resolvem o problema. Nem toda interação precisa de uma biblioteca, e nem toda página precisa executar código no cliente.", "O melhor ganho de performance costuma ser uma decisão que também simplifica a manutenção."] },
    ]
  },
  {
    source: "blog",
    slug: "componentes-previsiveis", title: "Componentes pequenos, comportamentos previsíveis", summary: "Um bom componente explica seu estado e não surpreende quem está usando.", date: "2026-02-14", tags: ["React", "JavaScript"], readTime: "4 min", sections: [
      { heading: "Comece pelo comportamento", paragraphs: ["Antes de desenhar uma API de componente, liste as ações disponíveis e o que muda depois de cada uma. Isso ajuda a perceber quando dois elementos visualmente parecidos têm responsabilidades diferentes.", "Uma aba troca um painel. Uma navegação muda de destino. Separar essas intenções melhora tanto a implementação quanto o uso por tecnologias assistivas."] },
      { heading: "O estado precisa ser observável", paragraphs: ["Um botão que expande conteúdo deve informar se está aberto e qual região controla. O nome e os atributos devem continuar coerentes depois da interação."], language: "TSX", code: "<button\n  aria-expanded={expanded}\n  aria-controls=\"project-list\"\n  onClick={() => setExpanded(!expanded)}\n>\n  {expanded ? 'Mostrar menos' : 'Mostrar mais'}\n</button>" },
      { heading: "Compor em vez de prever tudo", paragraphs: ["Componentes menores são mais fáceis de combinar, testar e descartar. Não é necessário criar uma opção para cada diferença que ainda não existe.", "Observe os usos reais, extraia padrões e preserve a possibilidade de mudanças. Uma interface consistente também precisa ser flexível."] },
    ]
  },
];

export const tagSlug = (tag: string) => tag.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, "-");
export const tags = [...new Set([...externalArticles, ...blogArticles].flatMap((article) => article.tags))].sort((a, b) => a.localeCompare(b, "pt-BR"));
export const dateLabel = (date: string) => new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
