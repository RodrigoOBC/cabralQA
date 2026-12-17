import type { Locale } from "@/lib/i18n";

export type EducationEntry = {
  id: string;
  type: "education" | "course";
  title: string;
  institution: string;
  period: string;
  completed?: boolean;
  description?: string;
  certificateUrl?: string;
};

// Substitua o exemplo por credenciais com a URL pública de validação.
type Certification = {
  name: Record<Locale, string>;
  issuer: string;
  year: string;
  url: string;
};

export const certifications: Certification[] = [
  {
    name: { pt: "Certificação em Testes de Software", en: "Software Testing Certification" },
    issuer: "",
    year: "",
    url: "",
  },
];

// Mantenha o mesmo id para cada entrada nos dois idiomas.
export const education: Record<Locale, EducationEntry[]> = {
  pt: [
    {
      id: "MBA-Gestao-de-Projetos",
      type: "education",
      title: "MBA em Gestão Estratégica de TI",
      completed: true,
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
      title: "AI Academy | IA Aplicada à Qualidade de Software",
      institution: "Radix",
      period: "2025",
      description: "Curso de especialização em Inteligência Artificial aplicada à Qualidade de Software, abordando técnicas de aprendizado de máquina, análise de dados e automação de testes para melhorar a eficiência e a precisão dos processos de desenvolvimento de software.",
    },
    {
      id: "Playwright-eXpress",
      type: "course",
      title: "Playwright eXpress",
      institution: "Roverstack",
      period: "2023",
      description: "Curso de especialização em Playwright eXpress, focado em automação de testes de aplicações web utilizando a ferramenta Playwright, abordando técnicas avançadas de teste, integração contínua e melhores práticas para garantir a qualidade do software.",
    },
  ],
  en: [
    {
      id: "MBA-Gestao-de-Projetos",
      type: "education",
      title: "MBA in Strategic IT Management",
      completed: true,
      institution: "PUC Minas",
      period: "2025 - 2026",
      description: "Postgraduate program in Strategic Information Technology Management, covering advanced topics in planning, implementation and management of IT projects.",
    },
    {
      id: "POS-CIENCIA-DADOS",
      type: "education",
      title: "Postgraduate Program in Data Science and Big Data",
      institution: "PUC Minas",
      period: "2020 - 2022",
      description: "Postgraduate program in Data Science and Big Data, focused on large-scale data analysis, machine learning and advanced data visualization techniques.",
    },
    {
      id: "BACHAREL-CIENCIAS-COMPUTACAO",
      type: "education",
      title: "Bachelor's Degree in Computer Science",
      institution: "UNICARIOCA",
      period: "2015 - 2019",
      description: "Undergraduate program in Computer Science, covering programming fundamentals, algorithms, data structures, operating systems and software development.",
    },
    {
      id: "AI-Academy",
      type: "course",
      title: "AI Academy | AI Applied to Software Quality",
      institution: "Radix",
      period: "2025",
      description: "Specialization course in artificial intelligence applied to software quality, covering machine learning, data analysis and test automation techniques to improve the efficiency and accuracy of software development processes.",
    },
    {
      id: "Playwright-eXpress",
      type: "course",
      title: "Playwright eXpress",
      institution: "Roverstack",
      period: "2023",
      description: "Specialization course focused on web application test automation with Playwright, covering advanced testing techniques, continuous integration and best practices for software quality.",
    },
  ],
};
