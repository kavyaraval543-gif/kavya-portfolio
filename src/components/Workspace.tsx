"use client";

import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { workspaceArtifacts, type WorkspaceArtifact } from "@/data/workspace";
import { cn } from "@/lib/cn";

const rotations = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "-rotate-1", "rotate-1", "-rotate-2"];

function CardBody({ a }: { a: WorkspaceArtifact }) {
  switch (a.kind) {
    case "query":
      return (
        <pre className="mt-3 overflow-x-auto rounded-md bg-ink px-3 py-2 font-mono text-[10px] leading-relaxed text-paper/80">
{`SELECT utilization_bucket,
  AVG(defaulted::int)
FROM loans
GROUP BY 1;`}
        </pre>
      );
    case "roadmap":
      return (
        <div className="mt-3 grid grid-cols-3 gap-2">
          {["Now", "Next", "Later"].map((col) => (
            <div key={col} className="rounded border border-line bg-paper p-1.5">
              <span className="label text-[7px] text-ink-faint">{col}</span>
            </div>
          ))}
        </div>
      );
    case "framework":
      return (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["Reach", "Impact", "Confidence", "Effort"].map((f) => (
            <span key={f} className="label rounded-full border border-navy/25 px-2 py-1 text-[8px] text-navy">
              {f}
            </span>
          ))}
        </div>
      );
    case "note":
      return null;
    case "chart":
      return (
        <div className="mt-3 flex h-10 items-end gap-1">
          {[30, 55, 40, 70, 50, 85, 60].map((h, i) => (
            <span key={i} className="w-full rounded-sm bg-navy/25" style={{ height: `${h}%` }} />
          ))}
        </div>
      );
    case "diagram":
      return (
        <div className="label mt-3 flex flex-wrap items-center gap-1 text-[9px] text-ink-muted">
          {a.title.split(" → ").map((seg, i, arr) => (
            <span key={seg} className="flex items-center gap-1">
              <span className="rounded border border-line px-1.5 py-1">{seg}</span>
              {i < arr.length - 1 ? <span className="text-ink-faint">→</span> : null}
            </span>
          ))}
        </div>
      );
    case "task":
    default:
      return (
        <div className="mt-3 flex items-center gap-2">
          <span className="h-3 w-3 shrink-0 rounded-sm border border-navy/40" />
          <span className="label text-[9px] text-ink-faint">In progress</span>
        </div>
      );
  }
}

export function Workspace() {
  return (
    <section className="relative py-28 md:py-36">
      <Container>
        <div className="flex items-baseline justify-between gap-6 border-b border-line pb-6">
          <Reveal>
            <h2 className="font-display text-4xl italic tracking-tight text-ink sm:text-5xl">
              What&apos;s on my desk.
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <span className="label hidden max-w-xs text-right text-[10px] text-ink-faint sm:block">
              representative, not screenshots
            </span>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-4">
          {workspaceArtifacts.map((a, i) => (
            <Reveal key={a.id} delay={i * 0.05} className={cn(i === 4 && "sm:col-span-2")}>
              <div
                className={cn(
                  "h-full rounded-lg border border-line bg-paper-deep/40 p-4 shadow-[3px_3px_0_0_var(--line)] transition-transform duration-300 hover:-translate-y-1",
                  rotations[i % rotations.length],
                  a.kind === "note" && "bg-rust/[0.06]"
                )}
              >
                <h3
                  className={cn(
                    a.kind === "note"
                      ? "font-display text-lg italic leading-snug text-ink"
                      : "text-sm font-medium leading-snug text-ink"
                  )}
                >
                  {a.title}
                </h3>
                {a.detail && a.kind !== "diagram" ? (
                  <p className="label mt-2 text-[9px] text-ink-faint">{a.detail}</p>
                ) : null}
                <CardBody a={a} />
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
