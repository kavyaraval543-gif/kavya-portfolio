import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { FlowDiagram } from "@/components/FlowDiagram";
import { ProjectVisual } from "@/components/ProjectVisual";
import { Contact } from "@/components/Contact";
import { projects, getProject } from "@/data/projects";
import { accent } from "@/lib/accent";
import { cn } from "@/lib/cn";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} — Kavya Raval`,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const a = accent[project.accent];
  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <main className="flex-1 pt-32 pb-8">
      <Container>
        <Reveal>
          <Link
            href="/#work"
            className="mono-label inline-flex items-center gap-2 text-[11px] text-white/40 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Work
          </Link>
        </Reveal>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span className="mono-label text-[11px] text-white/30">
            {project.index}
          </span>
          <span
            className={cn(
              "mono-label rounded-full border px-3 py-1 text-[10px]",
              a.border,
              a.text
            )}
          >
            {project.category}
          </span>
          {project.role ? (
            <span className="mono-label rounded-full border border-white/10 px-3 py-1 text-[10px] text-white/40">
              {project.role}
            </span>
          ) : null}
        </div>

        <Reveal delay={0.05}>
          <h1 className="mt-5 max-w-4xl text-4xl font-medium leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
            {project.title}
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/55">
            {project.summary}
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="mono-label rounded-full border border-white/10 px-3 py-1.5 text-[10px] text-white/50"
              >
                {t}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {project.stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-white/10 bg-white/[0.02] p-5"
              >
                <div
                  className={cn(
                    "font-mono text-2xl font-medium tracking-tight sm:text-3xl",
                    a.text
                  )}
                >
                  {s.value}
                </div>
                <p className="mt-2 text-xs text-white/45">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <ProjectVisual
            visual={project.visual}
            accentKey={project.accent}
            className="mt-10 h-64 md:h-80"
          />
        </Reveal>

        {project.flow ? (
          <Reveal delay={0.3}>
            <div className="mt-14">
              <p className="mono-label mb-6 text-[11px] text-white/35">
                {project.slug === "galaxy-crm"
                  ? "System architecture"
                  : "How this works"}
              </p>
              <FlowDiagram steps={project.flow} accentKey={project.accent} />
            </div>
          </Reveal>
        ) : null}

        <div className="mt-20 divide-y divide-white/10 border-t border-white/10">
          {project.sections.map((s, i) => (
            <Reveal key={s.heading} delay={0.04 * i}>
              <div className="grid gap-4 py-10 md:grid-cols-[220px_1fr] md:gap-10">
                <h2 className="mono-label text-[12px] text-white/40">
                  {s.heading}
                </h2>
                <div className="max-w-2xl space-y-4">
                  {s.body.map((p, pi) => (
                    <p
                      key={pi}
                      className="text-base leading-relaxed text-white/60"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {project.slug === "cred-engagement-trust" ? (
          <Reveal>
            <div className="mb-16">
              <p className="mono-label mb-4 text-[11px] text-white/35">
                Prioritization framework applied
              </p>
              <div className="grid gap-3 sm:grid-cols-4">
                {["Reach", "Impact", "Confidence", "Effort"].map((f) => (
                  <div
                    key={f}
                    className={cn(
                      "rounded-xl border bg-white/[0.02] p-4 text-center",
                      a.borderSoft
                    )}
                  >
                    <span className={cn("mono-label text-[11px]", a.text)}>
                      {f}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ) : null}

        <Reveal>
          <Link
            href={`/projects/${next.slug}`}
            className="group mb-24 flex items-center justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition-colors duration-300 hover:border-white/25"
          >
            <div>
              <p className="mono-label text-[11px] text-white/35">
                Next project
              </p>
              <p className="mt-2 text-2xl font-medium tracking-tight text-white">
                {next.title}
              </p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-white/30 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white" />
          </Link>
        </Reveal>
      </Container>

      <Contact />
    </main>
  );
}
