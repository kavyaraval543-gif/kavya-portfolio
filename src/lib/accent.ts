// Literal Tailwind class strings per accent — kept explicit (not templated) so the
// JIT compiler can statically detect every class in source.
export type AccentKey = "lime" | "sky" | "amber" | "violet" | "rose" | "emerald";

export const accent: Record<
  AccentKey,
  {
    text: string;
    textDim: string;
    bg: string;
    bgSoft: string;
    border: string;
    borderSoft: string;
    ring: string;
    dot: string;
    fill: string;
    stroke: string;
    glow: string;
  }
> = {
  lime: {
    text: "text-lime-300",
    textDim: "text-lime-300/60",
    bg: "bg-lime-300",
    bgSoft: "bg-lime-300/10",
    border: "border-lime-300/40",
    borderSoft: "border-lime-300/15",
    ring: "ring-lime-300/30",
    dot: "bg-lime-300",
    fill: "fill-lime-300",
    stroke: "stroke-lime-300",
    glow: "shadow-[0_0_50px_-12px_rgba(190,242,100,0.6)]",
  },
  sky: {
    text: "text-sky-300",
    textDim: "text-sky-300/60",
    bg: "bg-sky-300",
    bgSoft: "bg-sky-300/10",
    border: "border-sky-300/40",
    borderSoft: "border-sky-300/15",
    ring: "ring-sky-300/30",
    dot: "bg-sky-300",
    fill: "fill-sky-300",
    stroke: "stroke-sky-300",
    glow: "shadow-[0_0_50px_-12px_rgba(125,211,252,0.6)]",
  },
  amber: {
    text: "text-amber-300",
    textDim: "text-amber-300/60",
    bg: "bg-amber-300",
    bgSoft: "bg-amber-300/10",
    border: "border-amber-300/40",
    borderSoft: "border-amber-300/15",
    ring: "ring-amber-300/30",
    dot: "bg-amber-300",
    fill: "fill-amber-300",
    stroke: "stroke-amber-300",
    glow: "shadow-[0_0_50px_-12px_rgba(252,211,77,0.6)]",
  },
  violet: {
    text: "text-violet-300",
    textDim: "text-violet-300/60",
    bg: "bg-violet-300",
    bgSoft: "bg-violet-300/10",
    border: "border-violet-300/40",
    borderSoft: "border-violet-300/15",
    ring: "ring-violet-300/30",
    dot: "bg-violet-300",
    fill: "fill-violet-300",
    stroke: "stroke-violet-300",
    glow: "shadow-[0_0_50px_-12px_rgba(196,181,253,0.6)]",
  },
  rose: {
    text: "text-rose-300",
    textDim: "text-rose-300/60",
    bg: "bg-rose-300",
    bgSoft: "bg-rose-300/10",
    border: "border-rose-300/40",
    borderSoft: "border-rose-300/15",
    ring: "ring-rose-300/30",
    dot: "bg-rose-300",
    fill: "fill-rose-300",
    stroke: "stroke-rose-300",
    glow: "shadow-[0_0_50px_-12px_rgba(253,164,175,0.6)]",
  },
  emerald: {
    text: "text-emerald-300",
    textDim: "text-emerald-300/60",
    bg: "bg-emerald-300",
    bgSoft: "bg-emerald-300/10",
    border: "border-emerald-300/40",
    borderSoft: "border-emerald-300/15",
    ring: "ring-emerald-300/30",
    dot: "bg-emerald-300",
    fill: "fill-emerald-300",
    stroke: "stroke-emerald-300",
    glow: "shadow-[0_0_50px_-12px_rgba(110,231,183,0.6)]",
  },
};
