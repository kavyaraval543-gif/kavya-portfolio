"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { skillCategories } from "@/data/skills";
import { accent, AccentKey } from "@/lib/accent";
import { cn } from "@/lib/cn";

const SIZE = 240;
const CENTER = SIZE / 2;

function Constellation({
  title,
  accentKey,
  skills,
}: {
  title: string;
  accentKey: AccentKey;
  skills: string[];
}) {
  const a = accent[accentKey];
  const [hovered, setHovered] = useState<number | null>(null);
  const n = skills.length;

  const nodes = skills.map((label, i) => {
    const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
    const radius = i % 2 === 0 ? SIZE * 0.28 : SIZE * 0.4;
    return {
      label,
      x: CENTER + radius * Math.cos(angle),
      y: CENTER + radius * Math.sin(angle),
      i,
    };
  });

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
      <div className="mono-label mb-4 flex items-center gap-2 text-[11px] text-white/50">
        <span className={cn("h-1.5 w-1.5 rounded-full", a.dot)} />
        {title}
        <span className="text-white/25">· {n}</span>
      </div>

      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="mx-auto block w-full max-w-[220px]"
      >
        {nodes.map((node) => (
          <line
            key={"l" + node.i}
            x1={CENTER}
            y1={CENTER}
            x2={node.x}
            y2={node.y}
            className={cn(
              "transition-[opacity,stroke] duration-300",
              hovered === node.i ? a.stroke : "stroke-white/10"
            )}
            strokeWidth={hovered === node.i ? 1.4 : 1}
            opacity={hovered === null || hovered === node.i ? 1 : 0.35}
          />
        ))}
        <circle cx={CENTER} cy={CENTER} r={4} className={a.fill} />
        {nodes.map((node) => (
          <motion.circle
            key={"n" + node.i}
            cx={node.x}
            initial={{ cy: node.y }}
            animate={{ cy: [node.y - 3, node.y + 3, node.y - 3] }}
            transition={{
              duration: 3 + (node.i % 3),
              repeat: Infinity,
              ease: "easeInOut",
              delay: node.i * 0.15,
            }}
            r={hovered === node.i ? 5 : 3}
            className={cn(a.fill, "cursor-pointer transition-[opacity,r] duration-200")}
            opacity={hovered === null || hovered === node.i ? 1 : 0.35}
            onMouseEnter={() => setHovered(node.i)}
            onMouseLeave={() => setHovered(null)}
          />
        ))}
      </svg>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {skills.map((s, i) => (
          <button
            type="button"
            key={s}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            className={cn(
              "mono-label rounded-full border px-2.5 py-1 text-[9px] transition-colors duration-200",
              hovered === i
                ? cn(a.border, a.text, a.bgSoft)
                : "border-white/10 text-white/45 hover:border-white/25"
            )}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="toolbox" className="relative py-28 md:py-36">
      <Container>
        <SectionHeading
          eyebrow="Toolbox"
          title="The ecosystem I operate in."
          description="Not a proficiency bar in sight — this is what I actually reach for, grouped by where it sits in the stack. Hover a node or a tag."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {skillCategories.map((cat, i) => (
            <Reveal key={cat.id} delay={i * 0.1}>
              <Constellation title={cat.title} accentKey={cat.accent} skills={cat.skills} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
