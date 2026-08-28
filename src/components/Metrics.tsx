"use client";

import { motion } from "framer-motion";
import { TrendingDown, TrendingUp } from "lucide-react";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { CornerFrame } from "./CornerFrame";
import { AnimatedCounter } from "./AnimatedCounter";
import { Reveal } from "./Reveal";
import { metrics } from "@/data/metrics";
import { cn } from "@/lib/cn";

function MiniBars({ trend }: { trend?: "up" | "down" }) {
  const heights =
    trend === "down" ? [70, 58, 44, 30, 20] : [24, 36, 50, 62, 82];
  return (
    <div className="flex h-8 items-end gap-1" aria-hidden>
      {heights.map((h, i) => (
        <motion.span
          key={i}
          initial={{ height: 0 }}
          whileInView={{ height: `${h}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          style={{ height: `${h}%` }}
          className={cn(
            "w-1 rounded-full",
            trend === "down" ? "bg-lime-300/50" : "bg-white/25"
          )}
        />
      ))}
    </div>
  );
}

export function Metrics() {
  const featured = metrics.filter((m) => m.featured);
  const rest = metrics.filter((m) => !m.featured);

  return (
    <section id="metrics" className="relative py-28 md:py-36">
      <Container>
        <SectionHeading
          eyebrow="By the numbers"
          title="Systems I've shipped, measured in outcomes."
          description="Not vanity metrics — every number here is a delay removed, a decision informed, or a dataset actually analyzed."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {featured.map((m, i) => (
            <Reveal key={m.id} delay={i * 0.08}>
              <CornerFrame className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition-colors duration-300 hover:border-lime-300/30 md:p-10">
                <div className="flex items-start justify-between">
                  <span className="mono-label text-[11px] text-white/35">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {m.trend === "down" ? (
                    <TrendingDown className="h-4 w-4 text-lime-300/60" />
                  ) : (
                    <TrendingUp className="h-4 w-4 text-white/25" />
                  )}
                </div>
                <div className="mt-6 font-mono text-5xl font-medium tracking-tight text-white sm:text-6xl">
                  <AnimatedCounter
                    value={m.value}
                    prefix={m.prefix}
                    suffix={m.suffix}
                    decimals={m.decimals ?? 0}
                  />
                </div>
                <p className="mt-3 max-w-[22ch] text-sm text-white/50">
                  {m.label}
                </p>
              </CornerFrame>
            </Reveal>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {rest.map((m, i) => (
            <Reveal key={m.id} delay={i * 0.06}>
              <div className="flex h-full flex-col justify-between gap-6 rounded-xl border border-white/10 bg-white/[0.02] p-5 transition-colors duration-300 hover:border-white/25">
                <div className="flex items-start justify-between">
                  <div className="font-mono text-2xl font-medium tracking-tight text-white sm:text-3xl">
                    <AnimatedCounter
                      value={m.value}
                      prefix={m.prefix}
                      suffix={m.suffix}
                      decimals={m.decimals ?? 0}
                    />
                  </div>
                  <MiniBars trend={m.trend} />
                </div>
                <p className="text-xs leading-snug text-white/45">{m.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
