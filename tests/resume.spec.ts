import { expect, test } from "./fixtures/portfolio";
import { getContent } from "../src/lib/localized-content";
import { getPortfolioContent } from "../src/content/portfolio";
import { certifications, education } from "../src/content/education";

for (const locale of ["pt", "en"] as const) {
  test(`resume shows the two latest roles and academic education (${locale})`, async ({ resume, home }) => {
    const labels = getContent(locale);
    const roles = getPortfolioContent(locale).experiences.slice(0, 2);
    const degrees = education[locale].filter((item) => item.type === "education");
    await resume.open(locale);
    const download = await resume.downloadPdf(labels.resume.download);
    expect(download.suggestedFilename()).toBe(`rodrigo-cabral-${locale}.pdf`);
    expect(await download.failure()).toBeNull();
    await expect(resume.entryHeadings(labels.resume.experience)).toHaveText(roles.map((role) => role.role));
    await expect(resume.header).toContainText(`QA Tech Lead · ${labels.resume.country}`);
    await expect(resume.email).toHaveCount(1);
    const academic = resume.section(labels.resume.education);
    await expect(resume.entryHeadings(labels.resume.education)).toHaveText(degrees.map((degree) => degree.title));
    await expect(academic).toContainText(labels.resume.completed);
    await expect(resume.entryHeadings(labels.resume.courses)).toHaveText(education[locale].filter((item) => item.type === "course").map((item) => item.title));
    await expect(resume.skillValues).toHaveText([...labels.resume.categories, ...labels.resume.proficiency].map(([, value]) => value));
    const certificationNames = certifications.map(({ name }) => name[locale].trim()).filter(Boolean);
    if (certificationNames.length > 0) {
      await expect(resume.entryHeadings(labels.resume.certifications, true)).toHaveText(certificationNames);
    } else {
      await expect(resume.sectionHeading(labels.resume.certifications)).toHaveCount(0);
    }
    await expect(resume.content).not.toContainText(/demonstrativo|sample|template|frontend/i);
    await resume.openFullHistory(labels.resume.experience, labels.resume.fullHistory);
    await expect(home.experience).toBeInViewport();
  });
}
