export type PublishedArticle = {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  language: "pt" | "en";
  summaries: { pt: string; en: string };
} & (
  | { source: "medium"; url: `https://medium.com/${string}` }
  | { source: "devto"; url: `https://dev.to/${string}` }
);

// List only verified public editions. Translations share a slug.
export const publishedArticles: PublishedArticle[] = [
  {
    "slug": "playwright-cli-ia",
    "title": "Playwright com TypeScript: será que a IA veio para ajudar? Playwright-CLI?",
    "date": "2026-02-24",
    "tags": [
      "Playwright",
      "TypeScript",
      "IA"
    ],
    "language": "pt",
    "source": "medium",
    "url": "https://medium.com/@rodrigo.oliveiracabral/playwright-com-typescript-ser%C3%A1-que-a-ia-veio-para-ajudar-playwright-cli-9f6001030a3c",
    "summaries": {
      "pt": "Um experimento com Playwright CLI e IA para automatizar fluxos do OrangeHRM, com revisão do código gerado.",
      "en": "An experiment using Playwright CLI and AI to automate OrangeHRM workflows, followed by a review of the generated code."
    }
  },
  {
    "slug": "playwright-typescript-framework",
    "title": "Playwright com TypeScript: Construindo um Framework de Automação (Parte 1)",
    "date": "2025-10-29",
    "tags": [
      "Playwright",
      "TypeScript"
    ],
    "language": "pt",
    "source": "medium",
    "url": "https://medium.com/@rodrigo.oliveiracabral/playwright-com-typescript-construindo-um-framework-de-automa%C3%A7%C3%A3o-parte-1-40dafb68409a",
    "summaries": {
      "pt": "Como organizar um template de automação com TypeScript, separar responsabilidades e preparar a base para novos testes.",
      "en": "How to structure a TypeScript automation template, separate responsibilities, and lay the groundwork for more tests."
    }
  },
  {
    "slug": "playwright-cpom",
    "title": "Automatizando testes com Playwright: Components Page Object Model",
    "date": "2025-05-17",
    "tags": [
      "Playwright",
      "Page Object"
    ],
    "language": "pt",
    "source": "medium",
    "url": "https://medium.com/@rodrigo.oliveiracabral/automatizando-testes-com-playwright-components-page-object-model-7d83b8ceedb3",
    "summaries": {
      "pt": "Uma evolução do Page Object para reaproveitar componentes de interface em diferentes páginas e cenários.",
      "en": "An extension of Page Object that makes interface components reusable across pages and scenarios."
    }
  },
  {
    "slug": "playwright-testes-de-falha",
    "title": "De QA para QA: Manipulando Requests no Playwright para Testes de Falha",
    "date": "2025-04-01",
    "tags": [
      "Playwright",
      "Testes Web"
    ],
    "language": "pt",
    "source": "medium",
    "url": "https://medium.com/@rodrigo.oliveiracabral/de-qa-para-qa-manipulando-requests-no-playwright-para-testes-de-falha-dad8eb79ff38",
    "summaries": {
      "pt": "Como interceptar requisições e alterar respostas para testar estados da interface que dependem da API.",
      "en": "How to intercept requests and modify responses to check UI states that depend on the API."
    }
  },
  {
    "slug": "cypress-page-object",
    "title": "Automatizando testes com Cypress e PageObject: uma abordagem prática",
    "date": "2024-12-05",
    "tags": [
      "Cypress",
      "Page Object"
    ],
    "language": "pt",
    "source": "medium",
    "url": "https://medium.com/@rodrigo.oliveiracabral/automatizando-testes-com-cypress-e-pageobject-uma-abordagem-pr%C3%A1tica-0c0e4e89e291",
    "summaries": {
      "pt": "Uma estrutura prática para separar cenários de teste dos detalhes de interação com a interface.",
      "en": "A practical structure for separating test scenarios from UI interaction details."
    }
  },
  {
    "slug": "primeiro-portfolio-flask",
    "title": "De QA para QA: Criando seu primeiro Portifólio WebSite",
    "date": "2024-10-17",
    "tags": [
      "Flask",
      "Portfólio"
    ],
    "language": "pt",
    "source": "medium",
    "url": "https://medium.com/@rodrigo.oliveiracabral/de-qa-para-qa-criando-seu-primeiro-portif%C3%B3lio-website-68179bc1bffc",
    "summaries": {
      "pt": "Um guia para montar um portfólio em Flask e manter experiências e projetos em arquivos JSON.",
      "en": "A guide to building a Flask portfolio with experience and project data stored in JSON files."
    }
  },
  {
    "slug": "docker-cypress",
    "title": "Docker para QAs: Ambiente de desenvolvimento Cypress com Docker",
    "date": "2024-07-31",
    "tags": [
      "Cypress",
      "Docker"
    ],
    "language": "pt",
    "source": "medium",
    "url": "https://medium.com/@rodrigo.oliveiracabral/docker-para-qas-ambiente-de-desenvolvimento-cypress-com-docker-545daa77824a",
    "summaries": {
      "pt": "Como preparar um ambiente reproduzível para executar testes Cypress com Docker e Rancher Desktop.",
      "en": "How to set up a reproducible environment for Cypress tests with Docker and Rancher Desktop."
    }
  },
  {
    "slug": "docker-playwright",
    "title": "Docker para QAs: Padronizando seus Testes com Playwright",
    "date": "2024-05-30",
    "tags": [
      "Playwright",
      "Docker"
    ],
    "language": "pt",
    "source": "medium",
    "url": "https://medium.com/@rodrigo.oliveiracabral/docker-para-qas-padronizando-seus-testes-com-playwright-8a0d1babd90d",
    "summaries": {
      "pt": "Uma configuração de contêiner para rodar os mesmos testes Playwright sem depender do ambiente de cada máquina.",
      "en": "A container setup for running the same Playwright tests without depending on each machine's setup."
    }
  },
  {
    "slug": "playwright-vs-cypress",
    "title": "Playwright vs. Cypress — Uma Análise Detalhada",
    "date": "2023-12-14",
    "tags": [
      "Playwright",
      "Cypress"
    ],
    "language": "pt",
    "source": "medium",
    "url": "https://medium.com/@rodrigo.oliveiracabral/playwright-vs-cypress-uma-an%C3%A1lise-detalhada-e7ae66198c95",
    "summaries": {
      "pt": "Uma comparação prática da execução de testes nas duas ferramentas, incluindo o efeito do paralelismo.",
      "en": "A hands-on comparison of test execution in both tools, including the effect of parallelism."
    }
  },
  {
    "slug": "playwright-page-object",
    "title": "Automatizando testes com Playwright e PageObject: uma abordagem prática",
    "date": "2023-10-13",
    "tags": [
      "Playwright",
      "Page Object"
    ],
    "language": "pt",
    "source": "medium",
    "url": "https://medium.com/@rodrigo.oliveiracabral/automatizando-testes-com-playwright-e-pageobject-uma-abordagem-pr%C3%A1tica-e0f7aa39e36f",
    "summaries": {
      "pt": "Uma introdução a Page Object com Playwright para concentrar seletores e interações em componentes reutilizáveis do teste.",
      "en": "An introduction to Page Object with Playwright for keeping selectors and interactions reusable."
    }
  },
  {
    "slug": "playwright-basico",
    "title": "Playwright Básico — Introdução à Automação de Testes Web",
    "date": "2023-05-25",
    "tags": [
      "Playwright",
      "Testes Web"
    ],
    "language": "pt",
    "source": "medium",
    "url": "https://medium.com/@rodrigo.oliveiracabral/playwright-b%C3%A1sico-introdu%C3%A7%C3%A3o-%C3%A0-automa%C3%A7%C3%A3o-de-testes-web-e90428b176d2",
    "summaries": {
      "pt": "Do primeiro projeto à execução de um teste que navega na página e valida elementos da interface.",
      "en": "From setting up a project to running a test that navigates a page and checks UI elements."
    }
  },
  {
    slug: "playwright-basico",
    title: "Getting Started with Playwright — Introduction to Web Testing Automation",
    date: "2023-11-24",
    tags: ["Playwright", "Testes Web"],
    language: "en",
    source: "medium",
    url: "https://medium.com/@rodrigo.oliveiracabral/translated-version-basic-playwright-introduction-to-web-testing-automation-3fcf6497740c",
    summaries: {
      pt: "A edição em inglês do guia de introdução ao Playwright, da instalação ao primeiro teste web.",
      en: "An introduction to Playwright that covers installation, browser navigation, and a first web test.",
    },
  },
  {
    slug: "playwright-typescript-framework",
    title: "Playwright with TypeScript: Building an Automation Framework (Part 1)",
    date: "2025-11-05",
    tags: ["Playwright", "TypeScript"],
    language: "en",
    source: "devto",
    url: "https://dev.to/rodrigoobc/playwright-com-typescript-construindo-um-framework-de-automacao-parte-1-3k3h",
    summaries: {
      pt: "A edição em inglês da primeira parte do guia sobre estrutura de projetos de automação com Playwright.",
      en: "How to structure a test automation project with TypeScript and the Component Page Object Model.",
    },
  },
  {
    slug: "playwright-cli-ia",
    title: "Playwright with TypeScript: Is AI really here to help? Playwright-cli?",
    date: "2026-02-25",
    tags: ["Playwright", "TypeScript", "IA"],
    language: "en",
    source: "devto",
    url: "https://dev.to/rodrigoobc/playwright-with-typescript-is-ai-really-here-to-help-playwright-cli-51g3",
    summaries: {
      pt: "A edição em inglês do experimento com IA e Playwright CLI na automação do OrangeHRM.",
      en: "An experiment using AI and Playwright CLI to automate OrangeHRM workflows and assess the generated tests.",
    },
  },
];
