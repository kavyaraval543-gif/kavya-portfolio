export type Metric = {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  trend?: "up" | "down";
  featured?: boolean;
};

export const metrics: Metric[] = [
  {
    id: "projects",
    value: 65,
    suffix: "+",
    label: "Concurrent projects managed",
    trend: "up",
    featured: true,
  },
  {
    id: "loan-portfolio",
    value: 1.98,
    prefix: "$",
    suffix: "B",
    decimals: 2,
    label: "Loan portfolio analyzed",
    trend: "up",
    featured: true,
  },
  {
    id: "reporting-delay",
    value: 45,
    suffix: "%",
    label: "Reduction in reporting delays",
    trend: "down",
  },
  {
    id: "manual-tracking",
    value: 30,
    suffix: "%",
    label: "Reduction in manual task tracking",
    trend: "down",
  },
  {
    id: "checkin-time",
    value: 35,
    suffix: "%",
    label: "Reduction in check-in time",
    trend: "down",
  },
  {
    id: "orders",
    value: 99,
    suffix: "K+",
    label: "Orders analyzed",
    trend: "up",
  },
  {
    id: "revenue",
    value: 16,
    prefix: "$",
    suffix: "M+",
    label: "Revenue analyzed",
    trend: "up",
  },
];
