import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { about } from "@/data/about";

export function About() {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <Container>
        <div className="flex items-baseline justify-between gap-6 border-b border-line pb-6">
          <Reveal>
            <span className="label text-[11px] text-ink-faint">{about.kicker}</span>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-pretty text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl">
              {about.hook}
            </h2>
          </Reveal>
          <div className="flex flex-col gap-5 md:pt-2">
            {about.body.map((p) => (
              <Reveal key={p} delay={0.08}>
                <p className="text-pretty text-lg leading-relaxed text-ink-soft">{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.16}>
              <p className="text-pretty text-base leading-relaxed text-ink-muted">
                {about.background}
              </p>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
