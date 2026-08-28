"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Target, Layers, Hammer, LineChart, RefreshCw } from "lucide-react";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { CornerFrame } from "./CornerFrame";
import { Reveal } from "./Reveal";
import { workflow } from "@/data/workflow";
import { cn } from "@/lib/cn";

const icons = { search: Search, target: Target, layers: Layers, hammer: Hammer, chart: LineChart, refresh: RefreshCw };

export function Workflow() {
  const [active, setActive] = useState(0);
  const step = workflow[active];
  const Icon = icons[step.icon];

  return (
    <section id="process" className="relative py-28 md:py-36">
      <Container>
        <SectionHeading
          eyebrow="How I work"
          title="My operating system, not a skills list."
          description="Six repeatable steps I run every project through — from ambiguous problem to shipped, measured outcome."
        />

        <Reveal delay={0.1}>
          <div className="mt-14 grid gap-6 lg:grid-cols-[300px_1fr]">
            <div className="relative flex gap-4 overflow-x-auto lg:flex-col lg:gap-1 lg:overflow-visible">
              <div
                className="absolute left-[15px] top-2 hidden w-px bg-white/10 lg:block"
                style={{ height: "calc(100% - 16px)" }}
                aria-hidden
              />
              {workflow.map((w, i) => {
                const StepIcon = icons[w.icon];
                const isActive = i === active;
                return (
                  <button
                    key={w.index}
                    onClick={() => setActive(i)}
                    className={cn(
                      "group relative z-10 flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors duration-300 lg:w-full",
                      isActive ? "bg-white/[0.05]" : "hover:bg-white/[0.03]"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
                        isActive
                          ? "border-lime-300/50 bg-lime-300/10 text-lime-300"
                          : "border-white/15 text-white/40"
                      )}
                    >
                      <StepIcon className="h-3.5 w-3.5" />
                    </span>
                    <div className="whitespace-nowrap lg:whitespace-normal">
                      <span className="mono-label block text-[10px] text-white/30">
                        {w.index}
                      </span>
                      <span
                        className={cn(
                          "text-sm font-medium transition-colors duration-300",
                          isActive ? "text-white" : "text-white/60"
                        )}
                      >
                        {w.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <CornerFrame className="min-h-[280px] rounded-2xl border border-white/10 bg-white/[0.02] p-8 md:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step.index}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-lime-300/40 bg-lime-300/10 text-lime-300">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="mono-label text-[11px] text-white/35">
                        Step {step.index}
                      </span>
                      <h3 className="text-2xl font-medium tracking-tight text-white">
                        {step.title}
                      </h3>
                    </div>
                  </div>
                  <ul className="mt-8 grid gap-3 sm:grid-cols-3">
                    {step.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-4 text-sm text-white/60"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </CornerFrame>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
