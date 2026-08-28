"use client";

import { Users, LineChart, Sparkles, FileText, ArrowRight } from "lucide-react";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { CornerFrame } from "./CornerFrame";
import { AnimatedCounter } from "./AnimatedCounter";
import { Reveal } from "./Reveal";
import { experience } from "@/data/experience";

const icons = {
  coordination: Users,
  dashboards: LineChart,
  ai: Sparkles,
  quotations: FileText,
};

export function Experience() {
  return (
    <section id="experience" className="relative py-28 md:py-36">
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="A command center for 65+ moving projects."
          description="One role, run like a system: status tracked in real time, delays measured, workflows redesigned with the AI team."
        />

        <Reveal delay={0.1}>
          <CornerFrame className="mt-14 rounded-2xl border border-white/10 bg-white/[0.02]">
            <div className="grid lg:grid-cols-[320px_1fr]">
              {/* Header panel */}
              <div className="flex flex-col justify-between gap-8 border-b border-white/10 p-8 lg:border-b-0 lg:border-r">
                <div>
                  <span className="mono-label text-[11px] text-white/35">
                    Role 01
                  </span>
                  <h3 className="mt-3 text-2xl font-medium tracking-tight text-white">
                    {experience.company}
                  </h3>
                  <p className="mt-1 text-sm text-white/50">{experience.role}</p>
                  <p className="mono-label mt-4 text-[11px] text-white/35">
                    {experience.start} — {experience.end}
                  </p>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 w-fit">
                  <span className="h-1.5 w-1.5 rounded-full bg-lime-300" />
                  <span className="mono-label text-[10px] text-white/50">
                    Engagement · {experience.status}
                  </span>
                </div>
              </div>

              {/* Stats + log */}
              <div className="p-8">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {experience.stats.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-xl border border-white/10 bg-white/[0.02] p-5"
                    >
                      <div className="font-mono text-3xl font-medium tracking-tight text-white">
                        {s.trend === "down" ? "↓" : ""}
                        <AnimatedCounter value={s.value} suffix={s.suffix} />
                      </div>
                      <p className="mt-2 text-xs text-white/45">{s.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl border border-lime-300/20 bg-lime-300/[0.04] px-5 py-4">
                  <ArrowRight className="h-4 w-4 shrink-0 text-lime-300/70" />
                  <p className="text-sm text-white/70">
                    Quotation turnaround:{" "}
                    <span className="mono-label text-white/40 line-through">
                      {experience.quotationTurnaround.before}
                    </span>{" "}
                    <span className="text-lime-300">
                      → {experience.quotationTurnaround.after}
                    </span>{" "}
                    after redesigning the workflow with the AI team.
                  </p>
                </div>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  {experience.groups.map((g) => {
                    const Icon = icons[g.icon];
                    return (
                      <div key={g.id}>
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-white/40" />
                          <span className="mono-label text-[11px] text-white/40">
                            {g.title}
                          </span>
                        </div>
                        <ul className="mt-3 space-y-2">
                          {g.items.map((item) => (
                            <li
                              key={item}
                              className="flex gap-2 text-sm leading-relaxed text-white/60"
                            >
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/25" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </CornerFrame>
        </Reveal>
      </Container>
    </section>
  );
}
