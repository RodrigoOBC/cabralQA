import type { Locale } from "@/lib/i18n";

export type FeaturedRepository = {
  name: string;
  url: string;
  description: string;
  technologies: string[];
  visualLabel: string;
  image?: string;
};

const shared: Array<Pick<FeaturedRepository, "name" | "url" | "technologies" | "image">> = [
  { name: "cabralQA", url: "https://github.com/RodrigoOBC/cabralQA", technologies: ["Next.js", "TypeScript", "Playwright"], image: "/cabralqa-preview.png" },
  { name: "PlaywrightTemplateTypeScript", url: "https://github.com/RodrigoOBC/PlaywrightTemplateTypeScript", technologies: ["Playwright", "TypeScript", "Page Object Model"] },
  { name: "qa-skills", url: "https://github.com/RodrigoOBC/qa-skills", technologies: ["AI agents", "Playwright", "TypeScript"] },
];

const translations: Record<Locale, Array<Pick<FeaturedRepository, "description" | "visualLabel">>> = {
  pt: [
    { description: "Este portfólio reúne projetos, experiências e conteúdos em português e inglês, com Next.js e TypeScript.", visualLabel: "Portfólio e qualidade" },
    { description: "Template de automação de testes E2E com Playwright e TypeScript, organizado com Page Object Model e integração contínua.", visualLabel: "Automação de testes" },
    { description: "Coleção de skills reutilizáveis para agentes de IA voltadas a testes de software e engenharia de qualidade.", visualLabel: "Skills para qualidade" },
  ],
  en: [
    { description: "This portfolio brings together projects, experience and content in Portuguese and English, built with Next.js and TypeScript.", visualLabel: "Portfolio and quality" },
    { description: "An end-to-end test automation template using Playwright and TypeScript, organized with Page Object Model and continuous integration.", visualLabel: "Test automation" },
    { description: "A collection of reusable AI agent skills for software testing and quality engineering.", visualLabel: "Skills for quality" },
  ],
};

export function getFeaturedRepositories(locale: Locale): FeaturedRepository[] {
  return shared.map((repository, index) => ({ ...repository, ...translations[locale][index] }));
}
