import { articles, experiences, projects, profile, type Article, type Project } from "../lib/content";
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

const englishExperiences: Experience[] = experiences.map((experience, index) => ({
  company: experience.company,
  role: `Sample role ${index + 1}`,
  period: "Sample dates",
  description: "A placeholder for your professional experience.",
  bullets: [
    "Describe a responsibility or achievement here.",
    "Add a second example of your work here.",
    "Replace this demonstration content with your own experience.",
  ],
}));

const englishArticles: Article[] = articles.map((article, index) => ({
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

const portfolio: Record<Locale, PortfolioContent> = {
  pt: { profile, projects, experiences, articles },
  en: {
    profile: getContent("en").site,
    projects: projects.map((project, index) => ({ ...project, ...englishProjects[index] })),
    experiences: englishExperiences,
    articles: englishArticles,
  },
};

export function getPortfolioContent(locale: Locale): PortfolioContent {
  return portfolio[locale];
}
