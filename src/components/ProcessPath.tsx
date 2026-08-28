"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "./Reveal";
import { Container } from "./Container";
import { processSteps } from "@/data/process";
import { cn } from "@/lib/cn";

export function ProcessPath() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 60%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" className="relative py-28 md:py-36">
      <Container>
        <div className="flex items-baseline justify-between gap-6 border-b border-line pb-6">
          <Reveal>
            <h2 className="font-display text-4xl italic tracking-tight text-ink sm:text-5xl">
              A system, assembling.
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <span className="label hidden text-[11px] text-ink-faint sm:block">
              03 / how I think
            </span>
          </Reveal>
        </div>

        <div ref={ref} className="relative mt-16 pl-8 sm:pl-16">
          <div className="absolute left-2 top-2 bottom-2 w-px bg-line sm:left-4" aria-hidden />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-2 top-2 bottom-2 w-px origin-top bg-rust sm:left-4"
            aria-hidden
          />

          <div className="flex flex-col gap-14 sm:gap-20">
            {processSteps.map((step, i) => {
              const fromLeft = i % 2 === 0;
              return (
                <motion.div
                  key={step.index}
                  initial={{
                    opacity: 0,
                    x: fromLeft ? -30 : 30,
                    rotate: fromLeft ? -2 : 2,
                  }}
                  whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  <span
                    className="absolute -left-8 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-rust bg-paper sm:-left-16"
                    aria-hidden
                  />
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-8">
                    <div className="flex items-baseline gap-3 sm:w-56 sm:shrink-0">
                      <span className="label text-[11px] text-ink-faint">{step.index}</span>
                      <h3 className="font-display text-2xl tracking-tight text-ink sm:text-3xl">
                        {step.title}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {step.items.map((item) => (
                        <span
                          key={item}
                          className={cn(
                            "label rounded-full border border-line px-3 py-1.5 text-[10px] text-ink-muted",
                            "bg-paper-deep/40"
                          )}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
