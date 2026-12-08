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
      id: "MBA-Gestao-de-Projetos",
      type: "education",
      title: "MBA em Gestão Estratégica de TI",
      institution: "PUC Minas",
      period: "2025 - 2026",
      description: "Curso de pós-graduação em Gestão Estratégica de Tecnologia da Informação, abordando tópicos avançados em planejamento, implementação e gerenciamento de projetos de TI.",
    },
    {
      id: "POS-CIENCIA-DADOS",
      type: "education",
      title: "Pós-graduação em Ciência de Dados e Big Data",
      institution: "PUC Minas",
      period: "2020 - 2022",
      description: "Curso de pós-graduação em Ciência de Dados e Big Data, focado em análise de grandes volumes de dados, aprendizado de máquina e técnicas avançadas de visualização de dados.",
    },
    {
      id: "BACHAREL-CIENCIAS-COMPUTACAO",
      type: "education",
      title: "Bacharelado em Ciências da Computação",
      institution: "UNICARIOCA",
      period: "2015 - 2019",
      description: "Curso de graduação em Ciências da Computação, abrangendo fundamentos de programação, algoritmos, estruturas de dados, sistemas operacionais e desenvolvimento de software.",
    },
    {
      id: "AI-Academy",
      type: "course",
      title: "AI Academy | IA Aplicada à Qualidade de Software	",
      institution: "Radix",
      period: "2025",
      description: "Curso de especialização em Inteligência Artificial aplicada à Qualidade de Software, abordando técnicas de aprendizado de máquina, análise de dados e automação de testes para melhorar a eficiência e a precisão dos processos de desenvolvimento de software.",
    },
    {
      id: "AI-Academy",
      type: "course",
      title: "Playwright eXpress",
      institution: "Roverstack",
      period: "2023",
      description: "Curso de especialização em Playwright eXpress, focado em automação de testes de aplicações web utilizando a ferramenta Playwright, abordando técnicas avançadas de teste, integração contínua e melhores práticas para garantir a qualidade do software.",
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
