"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container } from "./Container";
import { getProject, type Project } from "@/data/projects";

const project = getProject("galaxy-crm")!;

type Token = {
  before: string;
  after: string;
  chaos: { x: number; y: number; r: number };
  grid: { x: number; y: number };
};

const TOKENS: Token[] = [
  { before: "Spreadsheet", after: "Project tracking", chaos: { x: -150, y: -70, r: -12 }, grid: { x: -168, y: -54 } },
  { before: "Chat thread", after: "Quotation builder", chaos: { x: 90, y: -100, r: 9 }, grid: { x: -56, y: -54 } },
  { before: "One-off doc", after: "Floor-plan view", chaos: { x: 160, y: -20, r: 14 }, grid: { x: 56, y: -54 } },
  { before: "Email thread", after: "Automated pricing", chaos: { x: -110, y: 40, r: 8 }, grid: { x: 168, y: -54 } },
  { before: "Spreadsheet copy", after: "KPI dashboards", chaos: { x: 20, y: 90, r: -10 }, grid: { x: -56, y: 54 } },
  { before: "Sticky note", after: "Notifications", chaos: { x: 140, y: 80, r: -6 }, grid: { x: 56, y: 54 } },
];

const beats = [
  {
    range: [0, 0.22] as const,
    label: "The problem",
    text: "Sales, Operations, and the AI team were each tracking the same 65+ projects in different places — spreadsheets, chat threads, one-off documents.",
  },
  {
    range: [0.22, 0.45] as const,
    label: "The system",
    text: "A centralized CRM: one record for project status, quotations, and pricing that every function could trust at the same time.",
  },
  {
    range: [0.45, 0.7] as const,
    label: "The workflow",
    text: "Six modules, one source of truth. A status change in one view is reflected everywhere else — no re-entry, no stale numbers.",
  },
  {
    range: [0.7, 1] as const,
    label: "The impact",
    text: "The system behind the reporting and quotation improvements below — currently running 65+ concurrent projects.",
  },
];

type Beat = (typeof beats)[number];

function BeatText({
  beat,
  progress,
  index,
  total,
}: {
  beat: Beat;
  progress: MotionValue<number>;
  index: number;
  total: number;
}) {
  const fadeIn = index === 0 ? 0 : beat.range[0] - 0.03;
  const fadeOut = index === total - 1 ? 1 : beat.range[1] + 0.03;
  const opacity = useTransform(
    progress,
    [Math.max(0, fadeIn), beat.range[0], beat.range[1], Math.min(1, fadeOut)],
    [0, 1, 1, 0]
  );

  return (
    <motion.div style={{ opacity }} className="absolute inset-0">
      <span className="label text-[10px] text-navy">{beat.label}</span>
      <p className="mt-2 max-w-md text-pretty text-lg leading-relaxed text-ink-soft">
        {beat.text}
      </p>
    </motion.div>
  );
}

function StatsReveal({ progress, project: p }: { progress: MotionValue<number>; project: Project }) {
  const opacity = useTransform(progress, [0.72, 0.85], [0, 1]);
  const y = useTransform(progress, [0.72, 0.85], [16, 0]);

  return (
    <motion.div style={{ opacity, y }} className="mt-6 grid max-w-md grid-cols-3 gap-3">
      {p.stats.slice(0, 3).map((s) => (
        <div key={s.label} className="rounded-lg border border-line bg-paper-deep/40 p-3">
          <div className="font-display text-xl text-ink">{s.value}</div>
          <div className="mt-1 text-[10px] leading-tight text-ink-muted">{s.label}</div>
        </div>
      ))}
    </motion.div>
  );
}

function CaseStudyLink({ progress, slug }: { progress: MotionValue<number>; slug: string }) {
  const opacity = useTransform(progress, [0.8, 0.95], [0, 1]);

  return (
    <motion.div style={{ opacity }} className="mt-6">
      <Link
        href={`/projects/${slug}`}
        data-cursor="view project →"
        className="label inline-flex items-center gap-2 border-b border-ink pb-1 text-[12px] text-ink transition-colors hover:border-rust hover:text-rust"
      >
        View full case study
        <ArrowUpRight className="h-3.5 w-3.5" />
      </Link>
    </motion.div>
  );
}

function TokenChip({ token, progress }: { token: Token; progress: MotionValue<number> }) {
  const x = useTransform(progress, [0.15, 0.65], [token.chaos.x, token.grid.x]);
  const y = useTransform(progress, [0.15, 0.65], [token.chaos.y, token.grid.y]);
  const rotate = useTransform(progress, [0.15, 0.65], [token.chaos.r, 0]);
  const beforeOpacity = useTransform(progress, [0.3, 0.45], [1, 0]);
  const afterOpacity = useTransform(progress, [0.3, 0.45], [0, 1]);

  return (
    <motion.div
      style={{ x, y, rotate }}
      className="absolute left-1/2 top-1/2 flex h-16 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-lg border border-ink/15 bg-paper px-2 text-center shadow-[3px_3px_0_0_var(--line)] sm:h-20 sm:w-36"
    >
      <motion.span style={{ opacity: beforeOpacity }} className="label absolute text-[9px] text-ink-faint sm:text-[10px]">
        {token.before}
      </motion.span>
      <motion.span style={{ opacity: afterOpacity }} className="label absolute px-1 text-[9px] text-navy sm:text-[10px]">
        {token.after}
      </motion.span>
    </motion.div>
  );
}

export function FeaturedProject() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="work" className="relative">
      <Container>
        <div className="flex items-baseline justify-between gap-6 border-b border-line pb-6 pt-28 md:pt-36">
          <span className="label text-[11px] text-ink-faint">Featured project</span>
          <span className="label text-[11px] text-ink-faint">{project.index} / 06</span>
        </div>
      </Container>

      <div ref={ref} className="relative" style={{ height: "260vh" }}>
        <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
          <Container className="grid w-full items-center gap-10 md:grid-cols-2">
            <div>
              <p className="label text-[11px] text-rust">{project.category}</p>
              <h2 className="font-display mt-3 text-4xl italic tracking-tight text-ink sm:text-5xl md:text-6xl">
                {project.title}
              </h2>
              <p className="label mt-3 text-[11px] text-ink-muted">{project.role}</p>

              <div className="relative mt-8 h-32">
                {beats.map((beat, i) => (
                  <BeatText
                    key={beat.label}
                    beat={beat}
                    progress={scrollYProgress}
                    index={i}
                    total={beats.length}
                  />
                ))}
              </div>

              <StatsReveal progress={scrollYProgress} project={project} />

              <CaseStudyLink progress={scrollYProgress} slug={project.slug} />
            </div>

            <div className="relative hidden h-[360px] md:block" aria-hidden>
              {TOKENS.map((token, i) => (
                <TokenChip key={i} token={token} progress={scrollYProgress} />
              ))}
            </div>
          </Container>
        </div>
      </div>
    </section>
  );
}
