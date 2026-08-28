"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { certifications } from "@/data/certifications";
import { cn } from "@/lib/cn";

const filters = ["All", "Product", "Data", "Process"] as const;

export function LearningArchive() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const list =
    filter === "All" ? certifications : certifications.filter((c) => c.category === filter);

  return (
    <section className="relative py-20 md:py-28">
      <Container>
        <div className="flex flex-wrap items-baseline justify-between gap-6 border-b border-line pb-5">
          <Reveal>
            <h2 className="label text-[12px] text-ink-muted">Learning archive</h2>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="flex flex-wrap gap-1">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={cn(
                    "label rounded-full px-3 py-1 text-[10px] transition-colors",
                    filter === f ? "bg-ink text-paper" : "text-ink-faint hover:text-ink"
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.div layout className="mt-2 divide-y divide-line">
          {list.map((c) => (
            <motion.div
              layout
              key={c.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-between gap-4 py-3.5"
            >
              <div className="flex items-baseline gap-3">
                <span className="text-sm text-ink-soft">{c.name}</span>
                <span className="label text-[9px] text-ink-faint">{c.issuer}</span>
              </div>
              {c.status === "In Progress" ? (
                <span className="label flex shrink-0 items-center gap-1.5 text-[9px] text-rust">
                  <span className="h-1 w-1 animate-pulse rounded-full bg-rust" />
                  In progress
                </span>
              ) : (
                <span className="label shrink-0 text-[9px] text-ink-faint">Complete</span>
              )}
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
