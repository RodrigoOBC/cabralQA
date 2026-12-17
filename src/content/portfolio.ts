import { blogArticles, experiences, projects, profile, type Article, type BlogArticle, type Project } from "../lib/content";
import { publishedArticles, type PublishedArticle } from "./published-articles";
import type { Locale } from "../lib/i18n";
import { getContent } from "../lib/localized-content";

export type Experience = (typeof experiences)[number];
export type PortfolioContent = {
  profile: typeof profile;
  projects: Project[];
  experiences: Experience[];
  articles: Article[];
};

const englishProjects: Array<Pick<Project, "title" | "description" | "category">> = [
  { title: "Orbit Analytics", description: "A sample dashboard for exploring product metrics.", category: "Digital product" },
  { title: "Frequency", description: "A sample music discovery experience.", category: "Interactive experience" },
  { title: "Between the Lines", description: "A sample editorial platform for stories and ideas.", category: "Editorial platform" },
  ...projects.slice(3).map((_, index) => ({
    title: `Sample project ${index + 4}`,
    description: "A conceptual project ready to be replaced with your own work.",
    category: "Sample project",
  })),
];

const englishExperiences: Experience[] = [
  {
    company: "Radix",
    role: "Software Quality Technical Lead",
    period: "May 2023 — present",
    description: "Quality architecture, reliability at scale and strategic alignment between engineering and business.",
    bullets: [
      "Accelerated releases by leading efforts to fix flaky tests and eliminate regression testing bottlenecks.",
      "Designed and maintained automation frameworks with Playwright, Cypress and k6 for end-to-end, API and performance tests.",
      "Set quality priorities with engineering leads and product teams based on business goals.",
    ],
  },
  {
    company: "Radix",
    role: "Senior Software Quality Engineer",
    period: "Nov 2022 — Apr 2023",
    description: "Technical specialization in performance, contract testing and fostering an agile quality culture.",
    bullets: [
      "Integrated k6 performance tests into CI/CD pipelines to automate performance checks on each run.",
      "Led the adoption of Playwright for web automation and Pact for contract testing.",
      "Worked with QA, product and engineering teams to turn requirements into BDD test scenarios.",
    ],
  },
  {
    company: "Radix",
    role: "Software Quality Engineer",
    period: "Feb 2022 — Nov 2022",
    description: "Expanded technical expertise in web and API automation, framework architecture and continuous integration.",
    bullets: [
      "Expanded my technical expertise by automating complex web and API workflows with Playwright, Selenium and Cypress.",
      "Moved from executing tests to building solutions, improving the architecture and maintainability of existing automation frameworks.",
      "Integrated and optimized automated suites in CI/CD pipelines, ensuring rapid feedback for each release.",
    ],
  },
  {
    company: "Radix",
    role: "Junior Software Quality Engineer",
    period: "Jan 2020 — Feb 2022",
    description: "Transition from manual validation to independent end-to-end automation and delivery planning.",
    bullets: [
      "Progressed from manual validation to automation, creating and executing end-to-end scenarios that reduced the team's repetitive work.",
      "Gained autonomy throughout the quality lifecycle, supporting test planning and ensuring stable releases.",
      "Collaborated actively with developers and QA professionals to expand automated product coverage.",
    ],
  },
  {
    company: "Radix",
    role: "Software Quality Intern",
    period: "Feb 2019 — Jan 2020",
    description: "Building a foundation in test engineering and taking the first steps in API automation and BDD.",
    bullets: [
      "Built a solid foundation in quality engineering by creating comprehensive test plans for functional, integration and system testing.",
      "Started my automation journey by developing API tests and BDD scenarios with Gauge.",
      "Helped accelerate the team's early feedback cycles by turning functional specifications into executable scripts.",
    ],
  },
  {
    company: "MOBI2BUY",
    role: "Data Science Intern",
    period: "2018",
    description: "The starting point in programming and automation: cloud data processing, SQL and scripts to eliminate repetitive tasks.",
    bullets: [
      "Developed my first operational automation routines using Python and R, sparking a focus on efficiency and eliminating manual tasks.",
      "Structured and optimized SQL queries in relational and analytical databases (PostgreSQL and AWS Redshift) for data extraction and validation.",
      "Built automated cloud data integration and transfer routines connecting Python and R to AWS S3.",
    ],
  },
];

const englishArticles: BlogArticle[] = blogArticles.map((article, index) => ({
  ...article,
  title: `Sample article ${index + 1}`,
  summary: "A placeholder article for your portfolio.",
  sections: article.sections.map((section, sectionIndex) => ({
    ...section,
    heading: `Section ${sectionIndex + 1}`,
    paragraphs: ["Replace this placeholder with your own article content."],
    code: section.code?.replace("'Mostrar menos'", "'Show less'").replace("'Mostrar mais'", "'Show more'"),
  })),
}));

function getPublishedArticles(locale: Locale): Article[] {
  const preferred = new Map<string, PublishedArticle>();
  for (const article of publishedArticles) {
    if (!preferred.has(article.slug) || article.language === locale) {
      preferred.set(article.slug, article);
    }
  }
  return [...preferred.values()]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(({ summaries, ...article }) => ({
      ...article,
      summary: summaries[locale],
      alternates: publishedArticles
        .filter((edition) => edition.slug === article.slug && edition.url !== article.url)
        .map(({ title, language, url, source }) => ({ title, language, url, source })),
    }));
}

const portfolio: Record<Locale, PortfolioContent> = {
  pt: { profile, projects, experiences, articles: [...getPublishedArticles("pt"), ...blogArticles] },
  en: {
    profile: getContent("en").site,
    projects: projects.map((project, index) => ({ ...project, ...englishProjects[index] })),
    experiences: englishExperiences,
    articles: [...getPublishedArticles("en"), ...englishArticles],
  },
};

export function getPortfolioContent(locale: Locale): PortfolioContent {
  return portfolio[locale];
}
