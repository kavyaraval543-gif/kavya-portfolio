import { Trophy, Medal, Rocket, BarChart3 } from "lucide-react";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { leadershipRoles, achievements } from "@/data/leadership";

const icons = { trophy: Trophy, medal: Medal, rocket: Rocket, chart: BarChart3 };

export function Leadership() {
  return (
    <section className="relative py-28 md:py-36">
      <Container>
        <div className="flex items-baseline justify-between gap-6 border-b border-line pb-6">
          <Reveal>
            <h2 className="font-display text-4xl italic tracking-tight text-ink sm:text-5xl">
              Outside the day job.
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            {leadershipRoles.map((r, i) => (
              <Reveal key={r.title + r.org} delay={i * 0.08}>
                <div className="flex gap-5 border-t border-line pt-5">
                  <span className="label mt-0.5 shrink-0 text-[11px] text-ink-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-base font-medium text-ink">{r.title}</h3>
                    <p className="label mt-1 text-[10px] text-rust">{r.org}</p>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">{r.detail}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {achievements.map((a, i) => {
              const Icon = icons[a.icon];
              return (
                <Reveal key={a.title + a.detail} delay={i * 0.08}>
                  <div className="flex h-full flex-col gap-4 rounded-lg border border-line bg-paper-deep/40 p-5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-navy/30 text-navy">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h4 className="text-sm font-medium text-ink">{a.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted">{a.detail}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
