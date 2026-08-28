"use client";

import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { toolkit } from "@/data/toolkit";

export function Toolkit() {
  return (
    <section className="relative py-28 md:py-36">
      <Container>
        <div className="flex items-baseline justify-between gap-6 border-b border-line pb-6">
          <Reveal>
            <h2 className="font-display text-4xl italic tracking-tight text-ink sm:text-5xl">
              A technical notebook.
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <span className="label hidden text-[11px] text-ink-faint sm:block">toolkit</span>
          </Reveal>
        </div>

        <div className="mt-4 divide-y divide-line">
          {toolkit.map((group, i) => (
            <Reveal key={group.id} delay={i * 0.06}>
              <div className="grid gap-4 py-10 md:grid-cols-[minmax(0,280px)_1fr] md:gap-10">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-4xl italic tracking-tight text-ink-faint sm:text-5xl">
                    {group.index}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl tracking-tight text-ink">{group.title}</h3>
                    <p className="mt-1 max-w-[24ch] text-sm text-ink-muted">{group.description}</p>
                  </div>
                </div>
                <div className="flex flex-wrap content-start gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="label rounded-full border border-line px-3 py-1.5 text-[10px] text-ink-soft transition-colors hover:border-rust hover:text-rust"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
