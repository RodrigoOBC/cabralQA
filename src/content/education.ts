import type { Locale } from "@/lib/i18n";

export type EducationEntry = {
  id: string;
  type: "education" | "course";
  title: string;
  institution: string;
  period: string;
  description?: string;
  certificateUrl?: string;
};

// Exemplos demonstrativos: substitua pelos seus dados, mantendo o mesmo id nos dois idiomas.
export const education: Record<Locale, EducationEntry[]> = {
  pt: [
    {
      id: "formacao-exemplo",
      type: "education",
      title: "Formação de exemplo",
      institution: "Instituição de exemplo",
      period: "Período de exemplo",
      description: "Substitua pelos detalhes da sua formação.",
    },
    {
      id: "curso-exemplo",
      type: "course",
      title: "Curso de exemplo",
      institution: "Instituição de exemplo",
      period: "Período de exemplo",
      description: "Substitua pelos detalhes do seu curso.",
    },
  ],
  en: [
    {
      id: "formacao-exemplo",
      type: "education",
      title: "Sample education",
      institution: "Sample institution",
      period: "Sample dates",
      description: "Replace with details about your education.",
    },
    {
      id: "curso-exemplo",
      type: "course",
      title: "Sample course",
      institution: "Sample institution",
      period: "Sample dates",
      description: "Replace with details about your course.",
    },
  ],
};
