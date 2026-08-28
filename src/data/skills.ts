export type SkillCategory = {
  id: string;
  title: string;
  accent: "lime" | "sky" | "amber";
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "product",
    title: "Project & Product",
    accent: "lime",
    skills: [
      "Jira",
      "Notion",
      "Microsoft Project",
      "Trello",
      "Agile/Scrum",
      "Stakeholder Management",
      "Requirements Gathering",
      "Product Roadmaps",
      "RICE",
      "MoSCoW",
    ],
  },
  {
    id: "data",
    title: "Data",
    accent: "sky",
    skills: [
      "SQL",
      "Power BI",
      "Tableau",
      "Python",
      "Pandas",
      "NumPy",
      "DAX",
      "Excel",
      "A/B Testing",
      "EDA",
    ],
  },
  {
    id: "tech",
    title: "Tech",
    accent: "amber",
    skills: [
      "React",
      "Next.js",
      "Python",
      "Flask",
      "PostgreSQL",
      "Supabase",
      "REST APIs",
      "Git/GitHub",
      "IoT",
    ],
  },
];
