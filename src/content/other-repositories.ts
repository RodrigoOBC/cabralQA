import type { Locale } from "@/lib/i18n";

type Repository = {
  name: string;
  url: string;
  technologies: string[];
  description: string;
};

const repositories: Array<Omit<Repository, "description">> = [
  { name: "cabralscrumboard-test-automation", url: "https://github.com/RodrigoOBC/cabralscrumboard-test-automation", technologies: ["Playwright", "TypeScript", "CI/CD"] },
  { name: "PlaywrightTemplateNodejs", url: "https://github.com/RodrigoOBC/PlaywrightTemplateNodejs", technologies: ["Playwright", "JavaScript", "Docker"] },
  { name: "Cypress_devContainer", url: "https://github.com/RodrigoOBC/Cypress_devContainer", technologies: ["Cypress", "JavaScript", "Docker"] },
];

const descriptions: Record<Locale, string[]> = {
  pt: [
    "Framework de automação para o CabralScrumBoard, com testes de API e web, integração contínua e relatórios.",
    "Projeto de automação com Playwright e ambiente Docker para executar testes em um contêiner.",
    "Projeto de automação com Cypress e ambiente Docker para executar testes em um contêiner.",
  ],
  en: [
    "Test automation framework for CabralScrumBoard, covering API and web testing, continuous integration and reporting.",
    "A Playwright automation project with a Docker environment for running tests in a container.",
    "A Cypress automation project with a Docker environment for running tests in a container.",
  ],
};

export function getOtherRepositories(locale: Locale): Repository[] {
  return repositories.map((repository, index) => ({ ...repository, description: descriptions[locale][index] }));
}
