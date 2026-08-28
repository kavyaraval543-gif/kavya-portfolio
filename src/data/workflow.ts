export type WorkflowStep = {
  index: string;
  title: string;
  icon: "search" | "target" | "layers" | "hammer" | "chart" | "refresh";
  items: string[];
};

export const workflow: WorkflowStep[] = [
  {
    index: "01",
    title: "Discover",
    icon: "search",
    items: ["Research problems", "Talk to stakeholders", "Analyze data"],
  },
  {
    index: "02",
    title: "Define",
    icon: "target",
    items: ["Requirements", "User problems", "Success metrics"],
  },
  {
    index: "03",
    title: "Prioritize",
    icon: "layers",
    items: ["RICE", "MoSCoW", "Impact vs. effort"],
  },
  {
    index: "04",
    title: "Build",
    icon: "hammer",
    items: ["Work with engineering", "Track execution", "Manage timelines"],
  },
  {
    index: "05",
    title: "Measure",
    icon: "chart",
    items: ["Dashboards", "Data analysis", "Experiments"],
  },
  {
    index: "06",
    title: "Improve",
    icon: "refresh",
    items: ["Find bottlenecks", "Iterate", "Ship again"],
  },
];
