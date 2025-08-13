export interface ExperienceItem {
  position: string;
  company: string;
  period: string;
  description: string;
  skills?: string[];
}

export const experienceData: ExperienceItem[] = [
  {
    position: "Sofware Engineer 1",
    company: "MAQ Software",
    period: "2024 - Present",
    description: `Built scalable, test-driven web applications using React and .NET, with robust CI/CD pipelines and 80%+ test coverage.
Optimized data handling with SQL and Azure DevOps, improving efficiency and ensuring smooth cross-device experiences.`,
    skills: ["React", "TypeScript",".NET", "Redux", "CI/CD", "Azure"]
  },
  {
    position: "Associate Software Enginner",
    company: "MAQ Software",
    period: "2023 - 2024",
    description: "Developed and maintained multiple web applications. Collaborated with UX designers to implement responsive designs and improve user experience.",
    skills: ["React", "C#",".NET", "Azure"]
  },
];