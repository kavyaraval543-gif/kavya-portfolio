import { Trophy, Medal, Rocket, BarChart3 } from "lucide-react";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { leadershipRoles, achievements } from "@/data/leadership";

const icons = { trophy: Trophy, medal: Medal, rocket: Rocket, chart: BarChart3 };

export function Leadership() {
  return (
    <section id="leadership" className="relative py-28 md:py-36">
      <Container>
        <SectionHeading
          eyebrow="Leadership"
          title="Outside the day job."
          description="Running teams, organizing events, and competing — the same coordination muscle, different arena."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            {leadershipRoles.map((r, i) => (
              <Reveal key={r.title + r.org} delay={i * 0.08}>
                <div className="flex gap-5 rounded-xl border border-white/10 bg-white/[0.02] p-5">
                  <span className="mono-label mt-0.5 shrink-0 text-[11px] text-white/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-base font-medium text-white">{r.title}</h3>
                    <p className="mono-label mt-1 text-[11px] text-lime-300/70">
                      {r.org}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-white/50">
                      {r.detail}
                    </p>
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
                  <div className="flex h-full flex-col gap-4 rounded-xl border border-white/10 bg-white/[0.02] p-5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-lime-300/30 bg-lime-300/10 text-lime-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h4 className="text-sm font-medium text-white">{a.title}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-white/45">
                        {a.detail}
                      </p>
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
