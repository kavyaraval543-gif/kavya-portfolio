export type WorkspaceArtifact = {
  id: string;
  kind: "task" | "query" | "roadmap" | "framework" | "note" | "chart" | "diagram";
  title: string;
  detail?: string;
};

// Representative artifacts — the tools and processes are real, the specific
// contents here are illustrative reconstructions, not literal screenshots.
export const workspaceArtifacts: WorkspaceArtifact[] = [
  {
    id: "task",
    kind: "task",
    title: "Redesign quotation reporting workflow",
    detail: "with AI team · turnaround 4–5h → 1–2h",
  },
  {
    id: "query",
    kind: "query",
    title: "SQL — credit utilization vs. default rate",
    detail: "GROUP BY utilization_bucket",
  },
  {
    id: "roadmap",
    kind: "roadmap",
    title: "Now / Next / Later",
    detail: "KPI dashboards · notifications · automated pricing",
  },
  {
    id: "framework",
    kind: "framework",
    title: "RICE",
    detail: "Reach · Impact · Confidence · Effort",
  },
  {
    id: "note",
    kind: "note",
    title: "Stakeholders rarely disagree on the goal.",
    detail: "They disagree on the definition of done.",
  },
  {
    id: "chart",
    kind: "chart",
    title: "Revenue by category",
    detail: "illustrative",
  },
  {
    id: "diagram",
    kind: "diagram",
    title: "Frontend → API → Database → Deploy",
    detail: "Next.js · Flask · Supabase · Vercel",
  },
];
