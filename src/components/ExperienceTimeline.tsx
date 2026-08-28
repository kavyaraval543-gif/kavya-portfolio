"use client";

import { motion } from "framer-motion";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { AnimatedCounter } from "./AnimatedCounter";
import { experience } from "@/data/experience";

export function ExperienceTimeline() {
  return (
    <section id="experience" className="relative py-28 md:py-36">
      <Container>
        <div className="flex items-baseline justify-between gap-6 border-b border-line pb-6">
          <Reveal>
            <h2 className="font-display text-4xl italic tracking-tight text-ink sm:text-5xl">
              Real, not simulated.
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <span className="label hidden text-[11px] text-ink-faint sm:block">04 / experience</span>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-[220px_1fr]">
          <Reveal>
            <div className="md:sticky md:top-28">
              <span className="font-display block text-6xl italic tracking-tight text-ink sm:text-7xl">
                2026
              </span>
              <p className="mt-4 text-lg leading-snug text-ink">{experience.company}</p>
              <p className="label mt-2 text-[11px] text-ink-muted">{experience.role}</p>
              <p className="label mt-4 text-[10px] text-ink-faint">
                {experience.start} — {experience.end}
              </p>
              <div className="mt-4 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-navy" />
                <span className="label text-[10px] text-ink-muted">
                  Engagement · {experience.status}
                </span>
              </div>
            </div>
          </Reveal>

          <div className="relative border-l border-line pl-8 sm:pl-12">
            <Reveal>
              <div className="grid grid-cols-3 gap-4 sm:max-w-md">
                {experience.stats.map((s) => (
                  <div key={s.label}>
                    <div className="font-display text-3xl tracking-tight text-ink sm:text-4xl">
                      {s.trend === "down" ? "↓" : ""}
                      <AnimatedCounter value={s.value} suffix={s.suffix} />
                    </div>
                    <p className="mt-1 text-xs leading-tight text-ink-muted">{s.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <motion.div className="label relative mt-10 max-w-md -rotate-1 rounded-lg border border-navy/25 bg-navy/5 px-5 py-4 text-[13px] normal-case tracking-normal text-ink-soft shadow-[3px_3px_0_0_var(--line)]">
                Quotation turnaround:{" "}
                <span className="text-ink-faint line-through">
                  {experience.quotationTurnaround.before}
                </span>{" "}
                <span className="text-rust">→ {experience.quotationTurnaround.after}</span> — after
                redesigning the workflow with the AI team.
              </motion.div>
            </Reveal>

            <div className="mt-12 flex flex-col gap-10">
              {experience.groups.map((g, i) => (
                <Reveal key={g.id} delay={0.08 * i}>
                  <div className="relative">
                    <span className="absolute -left-[38px] top-1.5 h-2 w-2 rounded-full bg-ink sm:-left-[54px]" />
                    <span className="label text-[11px] text-ink-faint">{g.title}</span>
                    <ul className="mt-3 space-y-2">
                      {g.items.map((item) => (
                        <li key={item} className="max-w-xl text-[15px] leading-relaxed text-ink-soft">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
