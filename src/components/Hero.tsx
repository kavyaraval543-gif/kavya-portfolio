"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Container } from "./Container";
import { Button } from "./Button";
import { FlowDiagram } from "./FlowDiagram";

const headline = ["I turn chaos", "into systems", "that ship."];

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

const lineVariants: Variants = {
  hidden: { y: "110%" },
  show: (i: number) => ({
    y: "0%",
    transition: { duration: 0.9, delay: 0.15 + i * 0.1, ease: EASE_OUT_EXPO },
  }),
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-32 pb-16"
    >
      <Container className="flex flex-1 flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-300 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime-300" />
          </span>
          <span className="mono-label text-[11px] text-white/60">
            Open to internships &amp; opportunities
          </span>
        </motion.div>

        <h1 className="max-w-5xl text-[13vw] font-medium leading-[0.95] tracking-tight text-white sm:text-[9vw] md:text-[7.5vw] lg:text-[6.4vw]">
          {headline.map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                custom={i}
                variants={lineVariants}
                initial="hidden"
                animate="show"
                className={
                  i === headline.length - 1
                    ? "block text-white/90"
                    : "block"
                }
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-2xl"
        >
          <p className="mono-label text-sm text-lime-300/80 sm:text-base">
            Technical Project Management{" "}
            <span className="text-white/30">×</span> Product{" "}
            <span className="text-white/30">×</span> Data
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/50 sm:text-lg">
            Currently building at the intersection of technology, product
            execution, analytics, and AI.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Button href="#work" icon={<ArrowRight className="h-4 w-4" />}>
            View Selected Work
          </Button>
          <Button href="#contact" variant="secondary">
            Let&apos;s Connect
          </Button>
        </motion.div>
      </Container>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
      >
        <Container className="mt-16">
          <div className="mono-label mb-4 flex items-center gap-3 text-[10px] text-white/30">
            <span className="h-px w-6 bg-white/20" />
            How a project moves through my system
          </div>
          <FlowDiagram
            accentKey="lime"
            steps={[
              { label: "Idea" },
              { label: "Requirements" },
              { label: "Build" },
              { label: "Data" },
              { label: "Impact" },
            ]}
          />
        </Container>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
        className="pointer-events-none absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/25 sm:flex"
      >
        <span className="mono-label text-[10px]">Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </motion.div>
    </section>
  );
}
