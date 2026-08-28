"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";
import { accent, AccentKey } from "@/lib/accent";

export function FlowDiagram({
  steps,
  accentKey = "lime",
  className,
}: {
  steps: { label: string; sublabel?: string }[];
  accentKey?: AccentKey;
  className?: string;
}) {
  const a = accent[accentKey];
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn("w-full overflow-x-auto pb-1", className)}>
      <div className="min-w-[560px] sm:min-w-0">
        <div className="relative flex items-center justify-between">
          <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-white/10" />
          {!reduceMotion ? (
            <motion.div
              className={cn(
                "absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full",
                a.dot,
                a.glow
              )}
              animate={{ left: ["0%", "100%"] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "linear" }}
            />
          ) : null}
          {steps.map((step) => (
            <div
              key={step.label}
              className={cn(
                "mono-label relative z-10 flex h-9 items-center justify-center whitespace-nowrap rounded-full border bg-[#0c0d0f] px-4 text-[11px]",
                a.border,
                a.text
              )}
            >
              {step.label}
            </div>
          ))}
        </div>
        {steps.some((s) => s.sublabel) ? (
          <div className="mt-2 flex items-start justify-between">
            {steps.map((step) => (
              <span
                key={step.label}
                className="flex-1 text-center text-[10px] text-white/35"
              >
                {step.sublabel}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
