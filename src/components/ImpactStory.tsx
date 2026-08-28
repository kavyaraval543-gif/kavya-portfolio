"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { AnimatedCounter } from "./AnimatedCounter";
import { impactChains } from "@/data/impact";
import { metrics } from "@/data/metrics";
import { cn } from "@/lib/cn";

const scattered = metrics.filter((m) =>
  ["manual-tracking", "checkin-time", "orders", "revenue", "loan-portfolio"].includes(m.id)
);

const scatterStyle = [
  "sm:col-span-3 sm:row-span-2 sm:-rotate-1",
  "sm:col-span-3 sm:translate-y-4 sm:rotate-1",
  "sm:col-span-2 sm:-translate-y-2",
  "sm:col-span-2 sm:translate-y-6 sm:rotate-1",
  "sm:col-span-3 sm:row-span-2 sm:-translate-y-3 sm:-rotate-1",
];

export function ImpactStory() {
  return (
    <section className="relative py-28 md:py-36">
      <Container>
        <div className="flex items-baseline justify-between gap-6 border-b border-line pb-6">
          <Reveal>
            <h2 className="font-display text-4xl italic tracking-tight text-ink sm:text-5xl">
              Not stats. Cause and effect.
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <span className="label hidden text-[11px] text-ink-faint sm:block">02 / impact</span>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col gap-16">
          {impactChains.map((chain, ci) => (
            <Reveal key={chain.id} delay={ci * 0.1}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-6 sm:flex-nowrap">
                {chain.steps.map((step, i) => {
                  const isLink = step.value === "→";
                  return (
                    <div key={i} className="flex items-center gap-3">
                      {i > 0 && !isLink ? (
                        <ArrowRight className="hidden h-4 w-4 shrink-0 text-ink-faint sm:block" />
                      ) : null}
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.5, delay: i * 0.08 }}
                        className={cn(
                          "flex flex-col",
                          isLink ? "items-center px-1 text-ink-faint" : "min-w-[7ch]"
                        )}
                      >
                        <span
                          className={cn(
                            "font-display tracking-tight",
                            isLink
                              ? "text-2xl"
                              : "text-3xl text-ink sm:text-4xl md:text-5xl"
                          )}
                        >
                          {step.value}
                        </span>
                        <span className="label mt-1 max-w-[16ch] text-[10px] text-ink-muted">
                          {step.caption}
                        </span>
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-24 grid grid-cols-2 gap-4 sm:grid-cols-6">
          {scattered.map((m, i) => (
            <Reveal key={m.id} delay={i * 0.06} className={scatterStyle[i]}>
              <div className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-line bg-paper-deep/40 p-6">
                <span className="font-display text-4xl tracking-tight text-ink sm:text-5xl md:text-6xl">
                  <AnimatedCounter
                    value={m.value}
                    prefix={m.prefix}
                    suffix={m.suffix}
                    decimals={m.decimals ?? 0}
                  />
                </span>
                <p className="max-w-[20ch] text-sm text-ink-muted">{m.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
