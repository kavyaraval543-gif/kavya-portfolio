"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { ProjectVisual } from "./ProjectVisual";
import { accent } from "@/lib/accent";
import { cn } from "@/lib/cn";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, delay = 0 }: { project: Project; delay?: number }) {
  const a = accent[project.accent];

  return (
    <Reveal delay={delay}>
      <Link href={`/projects/${project.slug}`} className="group block h-full">
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors duration-300",
            "hover:bg-white/[0.035]"
          )}
        >
          <ProjectVisual visual={project.visual} accentKey={project.accent} className="h-44" />

          <div className="mt-5 flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="mono-label text-[11px] text-white/30">
                  {project.index}
                </span>
                <span className={cn("mono-label text-[10px]", a.text)}>
                  {project.category}
                </span>
              </div>
              <h3 className="mt-2 text-lg font-medium tracking-tight text-white">
                {project.title}
              </h3>
            </div>
            <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/40 transition-all duration-300 group-hover:border-white/30 group-hover:text-white">
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-white/50">
            {project.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tech.slice(0, 4).map((t) => (
              <span
                key={t}
                className="mono-label rounded-full border border-white/10 px-2 py-1 text-[9px] text-white/40"
              >
                {t}
              </span>
            ))}
            {project.tech.length > 4 ? (
              <span className="mono-label rounded-full border border-white/10 px-2 py-1 text-[9px] text-white/30">
                +{project.tech.length - 4}
              </span>
            ) : null}
          </div>
        </motion.div>
      </Link>
    </Reveal>
  );
}
