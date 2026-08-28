export type ProcessStep = {
  index: string;
  title: string;
  items: string[];
};

export const processSteps: ProcessStep[] = [
  { index: "01", title: "Discover", items: ["Research problems", "Talk to stakeholders", "Analyze data"] },
  { index: "02", title: "Define", items: ["Requirements", "User problems", "Success metrics"] },
  { index: "03", title: "Prioritize", items: ["RICE", "MoSCoW", "Impact vs. effort"] },
  { index: "04", title: "Build", items: ["Work with engineering", "Track execution", "Manage timelines"] },
  { index: "05", title: "Measure", items: ["Dashboards", "Data analysis", "Experiments"] },
  { index: "06", title: "Improve", items: ["Find bottlenecks", "Iterate", "Ship again"] },
];
