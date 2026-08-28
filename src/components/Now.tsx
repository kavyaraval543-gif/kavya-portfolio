import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { nowItems } from "@/data/now";

export function Now() {
  return (
    <section className="relative pb-28 md:pb-36">
      <Container>
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rust opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-rust" />
            </span>
            <span className="label text-[11px] text-ink-faint">Now</span>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
          {nowItems.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.05}>
              <div className="border-t border-line pt-4">
                <h3 className="font-display text-xl italic tracking-tight text-ink">
                  {item.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
