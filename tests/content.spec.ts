import { expect, test } from "@playwright/test";
import { blogArticles as articles } from "../src/lib/content";
import { formatLocalizedDate, htmlLang, isLocale, switchLocale } from "../src/lib/i18n";
import { getContent } from "../src/lib/localized-content";
import { getPortfolioContent } from "../src/content/portfolio";
import { education } from "../src/content/education";
import { EducationContent } from "../src/components/education-section";
import { ProjectArt } from "../src/components/project-art";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

test("localized portfolio content preserves stable identifiers", () => {
  const pt = getPortfolioContent("pt");
  const en = getPortfolioContent("en");
  expect(en.projects.map((project) => project.slug)).toEqual(pt.projects.map((project) => project.slug));
  expect(en.articles.map((article) => article.slug).sort()).toEqual(pt.articles.map((article) => article.slug).sort());
  expect(en.experiences).toHaveLength(pt.experiences.length);
  expect(en.experiences.map((experience) => experience.company)).toEqual(pt.experiences.map((experience) => experience.company));
  expect(en.experiences[0].role).toBe("Software Quality Technical Lead");
  expect(en.experiences[0].period).toBe("May 2023 — present");
  expect(en.projects[0].description).not.toBe(pt.projects[0].description);
  const englishPost = en.articles.find((article) => article.source === "blog")!;
  expect(englishPost.sections[0].paragraphs[0]).not.toBe(articles[0].sections[0].paragraphs[0]);
});

test("education translations preserve identifiers, institutions and periods", () => {
  expect(education.en.map(({ id, type, institution, period }) => ({ id, type, institution, period })))
    .toEqual(education.pt.map(({ id, type, institution, period }) => ({ id, type, institution, period })));
  expect(new Set(education.pt.map((entry) => entry.id)).size).toBe(education.pt.length);
  expect(education.en).toHaveLength(5);
});

test("generic content is loaded from matching locale files", () => {
  expect(getContent("pt").site.name).toBeTruthy();
  expect(getContent("en").site.name).toBe("Rodrigo Cabral");
  const ptKeys = new Set(Object.keys(getContent("pt").navigation));
  const enKeys = new Set(Object.keys(getContent("en").navigation));
  expect(ptKeys).toEqual(enKeys);
});

test("education renders grouped entries and optional certificates", () => {
  const html = renderToStaticMarkup(createElement(EducationContent, {
    locale: "en",
    items: [
      { id: "course", type: "course", title: "Testing", institution: "Example", period: "2024", certificateUrl: "https://example.com/certificate" },
      { id: "degree", type: "education", title: "Computing", institution: "University", period: "2020", description: "Studies" },
    ],
  }));
  expect(html.indexOf("Computing")).toBeLessThan(html.indexOf("Testing"));
  expect(html).toContain("View certificate");
  expect(html).toContain("https://example.com/certificate");
  expect(html).toContain("Studies");
});

test("project previews use the correct title and language for each variant", () => {
  for (const [variant, ptTitle, enTitle] of [
    ["analytics", "orbita.app / overview", "orbit"],
    ["music", "frequencia / descobrir", "frequency"],
    ["editorial", "entrelinhas / edição 01", "between the lines"],
  ] as const) {
    const pt = renderToStaticMarkup(createElement(ProjectArt, { variant }));
    const en = renderToStaticMarkup(createElement(ProjectArt, { variant, locale: "en" }));
    expect(pt).toContain(ptTitle);
    expect(en).toContain(`<span>${enTitle}</span>`);
    expect(en).not.toContain("Visão geral");
  }
});

test("locale helpers preserve paths, queries and anchors", () => {
  expect(isLocale("pt")).toBe(true);
  expect(isLocale("en")).toBe(true);
  expect(isLocale("fr")).toBe(false);
  expect(htmlLang("pt")).toBe("pt-BR");
  expect(htmlLang("en")).toBe("en");
  expect(switchLocale("/pt/blog/example?from=home#section", "en")).toBe("/en/blog/example?from=home#section");
  expect(switchLocale("/blog", "pt")).toBe("/pt/blog");
  expect(switchLocale("/", "en")).toBe("/en");
  expect(() => switchLocale("//example.com", "en")).toThrow();
  expect(() => switchLocale(String.raw`/\example.com/path`, "en")).toThrow();
  expect(formatLocalizedDate("2026-05-18", "pt")).toBe("18 de maio de 2026");
  expect(formatLocalizedDate("2026-05-18", "en")).toBe("May 18, 2026");
});
