"use client";

import { useId } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

export function RotatingBadge({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const id = useId().replace(/[:]/g, "");
  const repeated = `${text}   •   `.repeat(3);

  return (
    <div className={cn("relative h-32 w-32 shrink-0", className)} aria-hidden>
      <svg
        viewBox="0 0 100 100"
        className="h-full w-full motion-safe:animate-[spin_18s_linear_infinite]"
      >
        <defs>
          <path id={id} d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
        </defs>
        <text className="label fill-ink" style={{ fontSize: "7.4px", letterSpacing: "0.03em" }}>
          <textPath href={`#${id}`}>{repeated}</textPath>
        </text>
      </svg>
      <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-paper">
        <ArrowUpRight className="h-5 w-5 text-rust" />
      </span>
    </div>
  );
}
