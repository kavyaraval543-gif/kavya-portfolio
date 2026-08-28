export type ToolkitGroup = {
  id: string;
  index: string;
  title: string;
  description: string;
  items: string[];
};

export const toolkit: ToolkitGroup[] = [
  {
    id: "plan",
    index: "01",
    title: "Plan",
    description: "Getting the work into a shape a team can move on.",
    items: [
      "Jira",
      "Notion",
      "Microsoft Project",
      "Trello",
      "Agile/Scrum",
      "Stakeholder Management",
      "Requirements Gathering",
      "Product Roadmaps",
    ],
  },
  {
    id: "analyze",
    index: "02",
    title: "Analyze",
    description: "Finding out what's actually true before deciding anything.",
    items: [
      "SQL",
      "Power BI",
      "Tableau",
      "Python",
      "Pandas",
      "NumPy",
      "DAX",
      "Excel",
      "EDA",
    ],
  },
  {
    id: "build",
    index: "03",
    title: "Build",
    description: "Shipping the thing, not just specifying it.",
    items: [
      "React",
      "Next.js",
      "Flask",
      "PostgreSQL",
      "Supabase",
      "REST APIs",
      "Git/GitHub",
      "IoT",
    ],
  },
  {
    id: "decide",
    index: "04",
    title: "Decide",
    description: "Choosing what matters when everything feels urgent.",
    items: ["RICE", "MoSCoW", "A/B Testing", "Impact vs. Effort"],
  },
];
