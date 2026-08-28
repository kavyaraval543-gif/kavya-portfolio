"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { certifications } from "@/data/certifications";
import { cn } from "@/lib/cn";

const filters = ["All", "Product", "Data", "Process"] as const;

export function Certifications() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const list =
    filter === "All"
      ? certifications
      : certifications.filter((c) => c.category === filter);

  return (
    <section id="certifications" className="relative py-28 md:py-36">
      <Container>
        <SectionHeading
          eyebrow="Certifications"
          title="Continuous, structured learning."
          description="A mix of product, data, and process credentials — self-directed, not required."
        />

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={cn(
                  "mono-label rounded-full border px-4 py-2 text-[11px] transition-colors duration-200",
                  filter === f
                    ? "border-lime-300/40 bg-lime-300/10 text-lime-300"
                    : "border-white/10 text-white/45 hover:border-white/25 hover:text-white/70"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((c) => (
            <motion.div
              layout
              key={c.name}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="flex items-start justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-5"
            >
              <div>
                <h4 className="text-sm font-medium leading-snug text-white">
                  {c.name}
                </h4>
                <p className="mono-label mt-1.5 text-[10px] text-white/35">
                  {c.issuer}
                </p>
              </div>
              <span
                className={cn(
                  "mono-label shrink-0 whitespace-nowrap rounded-full border px-2 py-1 text-[9px]",
                  c.status === "In Progress"
                    ? "border-amber-300/30 text-amber-300/80"
                    : "border-white/10 text-white/35"
                )}
              >
                {c.status === "In Progress" ? (
                  <span className="mr-1 inline-block h-1 w-1 animate-pulse rounded-full bg-amber-300 align-middle" />
                ) : null}
                {c.status}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
