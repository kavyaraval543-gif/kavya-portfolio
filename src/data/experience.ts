export type ExperienceGroup = {
  id: string;
  title: string;
  icon: "coordination" | "dashboards" | "ai" | "quotations";
  items: string[];
};

export const experience = {
  company: "Galaxy Home Automation LLP",
  role: "Project Management Intern",
  start: "May 2026",
  end: "July 2026",
  status: "Complete" as const,
  stats: [
    { label: "Projects coordinated", value: 65, suffix: "+" },
    { label: "Reporting delay", value: 45, suffix: "%", trend: "down" as const },
    { label: "Manual tracking", value: 30, suffix: "%", trend: "down" as const },
  ],
  quotationTurnaround: {
    before: "4–5 hrs",
    after: "1–2 hrs",
  },
  groups: [
    {
      id: "coordination",
      title: "Cross-functional coordination",
      icon: "coordination",
      items: [
        "Coordinated 65+ concurrent technology projects across Sales, AI, and Operations teams.",
        "Tracked project status, progress, timelines, and cross-functional deliverables.",
      ],
    },
    {
      id: "dashboards",
      title: "Reporting & systems",
      icon: "dashboards",
      items: [
        "Built and maintained real-time reporting dashboards and notification workflows.",
        "Reduced reporting delays by 45% and manual task-tracking time by 30%.",
      ],
    },
    {
      id: "ai",
      title: "AI team collaboration",
      icon: "ai",
      items: [
        "Coordinated with the AI team to redesign quotation reporting workflows.",
        "Cut quotation turnaround time from 4–5 hours to 1–2 hours.",
      ],
    },
    {
      id: "quotations",
      title: "Documentation & tracking",
      icon: "quotations",
      items: ["Tracked 20+ quotations/BOQs using Excel."],
    },
  ] satisfies ExperienceGroup[],
};
