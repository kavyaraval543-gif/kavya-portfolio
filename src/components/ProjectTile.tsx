"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ProjectVisual } from "./ProjectVisual";
import { tone } from "@/lib/tone";
import { cn } from "@/lib/cn";
import type { Project } from "@/data/projects";

const spanClass: Record<Project["size"], string> = {
  large: "sm:col-span-7",
  small: "sm:col-span-5",
  narrow: "sm:col-span-5",
};

export function ProjectTile({
  project,
  wide = false,
}: {
  project: Project;
  wide?: boolean;
}) {
  const t = tone[project.tone];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className={cn("col-span-1", wide ? "sm:col-span-12" : spanClass[project.size])}
    >
      <Link
        href={`/projects/${project.slug}`}
        data-cursor="view project →"
        className="group block"
      >
        {project.size !== "narrow" ? (
          <ProjectVisual
            visual={project.visual}
            toneKey={project.tone}
            className="h-52 transition-transform duration-500 ease-out group-hover:scale-[1.02] sm:h-64"
          />
        ) : null}

        <div className="mt-5 flex items-start justify-between gap-4 border-t border-line pt-5">
          <div className="transition-transform duration-300 group-hover:translate-x-1">
            <div className="flex items-center gap-3">
              <span className="label text-[28px] leading-none text-ink-faint transition-colors duration-300 group-hover:text-rust">
                {project.index}
              </span>
              <span className={cn("label text-[10px]", t.text)}>{project.category}</span>
            </div>
            <h3 className="font-display mt-2 text-2xl italic tracking-tight text-ink sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              {project.summary}
            </p>
          </div>
          <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink-muted transition-all duration-300 group-hover:border-rust group-hover:text-rust">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((t2) => (
            <span key={t2} className="label rounded-full border border-line px-2 py-1 text-[9px] text-ink-faint">
              {t2}
            </span>
          ))}
        </div>
      </Link>
    </motion.div>
  );
}
