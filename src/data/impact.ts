export type ImpactChainStep = { value: string; caption: string };

export type ImpactChain = {
  id: string;
  steps: ImpactChainStep[];
};

export const impactChains: ImpactChain[] = [
  {
    id: "reporting",
    steps: [
      { value: "65+", caption: "concurrent projects, three teams" },
      { value: "→", caption: "fragmented coordination" },
      { value: "→", caption: "dashboards & workflows rebuilt" },
      { value: "45%", caption: "less reporting delay" },
    ],
  },
  {
    id: "quotations",
    steps: [
      { value: "20+", caption: "quotations tracked by hand" },
      { value: "→", caption: "workflow redesigned with the AI team" },
      { value: "4–5h → 1–2h", caption: "quotation turnaround" },
    ],
  },
];
