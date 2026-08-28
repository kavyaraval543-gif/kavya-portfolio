"use client";

import { motion } from "framer-motion";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { statement } from "@/data/statement";

export function Statement() {
  return (
    <section className="relative py-28 md:py-36">
      <Container>
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-start">
          <Reveal>
            <h2 className="font-display text-pretty text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl">
              {statement.hook}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="hidden md:block">
            <span className="label mt-3 block text-[11px] text-ink-faint">01 / intro</span>
          </Reveal>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-10 sm:ml-[20%] sm:max-w-xl">
          {statement.reveal.map((line, i) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="text-pretty text-xl leading-relaxed text-ink-soft sm:text-2xl"
            >
              {line}
            </motion.p>
          ))}
        </div>
      </Container>
    </section>
  );
}
