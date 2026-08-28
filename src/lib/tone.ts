// Two-tone accent system — literal Tailwind class strings (not templated) so
// the JIT compiler can statically detect every class in source.
import type { Tone } from "@/data/projects";

export const tone: Record<
  Tone,
  {
    text: string;
    bg: string;
    bgSoft: string;
    border: string;
    borderSoft: string;
    fill: string;
    stroke: string;
  }
> = {
  rust: {
    text: "text-rust",
    bg: "bg-rust",
    bgSoft: "bg-rust/10",
    border: "border-rust/50",
    borderSoft: "border-rust/20",
    fill: "fill-rust",
    stroke: "stroke-rust",
  },
  navy: {
    text: "text-navy",
    bg: "bg-navy",
    bgSoft: "bg-navy/10",
    border: "border-navy/40",
    borderSoft: "border-navy/15",
    fill: "fill-navy",
    stroke: "stroke-navy",
  },
};
