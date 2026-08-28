export type LeadershipRole = {
  title: string;
  org: string;
  detail: string;
};

export type Achievement = {
  title: string;
  detail: string;
  icon: "trophy" | "medal" | "rocket" | "chart";
};

export const leadershipRoles: LeadershipRole[] = [
  {
    title: "Sub-Head, R&D",
    org: "TechSafar 2026 · IEEE NMIMS MPSTME Student Branch",
    detail: "State-level R&D techfest.",
  },
  {
    title: "Organising Committee Member",
    org: "Taqneeq 18.0",
    detail: "Coordinated a 4-day multi-team tech fest.",
  },
  {
    title: "Advisory Member",
    org: "Team DARVIN, MPSTME",
    detail:
      "Supported the team representing NMIMS University at the Intelligent Ground Vehicle Competition, Oakland University, USA.",
  },
];

export const achievements: Achievement[] = [
  {
    title: "1st Place",
    detail: "Inter-campus Competition, Indore",
    icon: "trophy",
  },
  {
    title: "2nd Place",
    detail: "AI Whisperer Competition",
    icon: "medal",
  },
  {
    title: "Participant",
    detail: "Smart India Hackathon 2024",
    icon: "rocket",
  },
  {
    title: "91.64 Percentile",
    detail: "Samsung Semiconductor × IISc × Synopsys",
    icon: "chart",
  },
];
