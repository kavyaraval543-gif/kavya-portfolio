import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { CaseStudyFlow } from "@/components/CaseStudyFlow";
import { ProjectVisual } from "@/components/ProjectVisual";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { projects, getProject } from "@/data/projects";
import { tone } from "@/lib/tone";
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

  const t = tone[project.tone];
  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      <main className="flex-1 pt-32 pb-8">
        <Container>
          <Reveal>
            <Link
              href="/#work"
              className="label inline-flex items-center gap-2 text-[11px] text-ink-faint transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All work
            </Link>
          </Reveal>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="label text-[11px] text-ink-faint">{project.index}</span>
            <span className={cn("label rounded-full border px-3 py-1 text-[10px]", t.border, t.text)}>
              {project.category}
            </span>
            {project.role ? (
              <span className="label rounded-full border border-line px-3 py-1 text-[10px] text-ink-muted">
                {project.role}
              </span>
            ) : null}
          </div>

          <Reveal delay={0.05}>
            <h1 className="font-display mt-5 max-w-4xl text-4xl italic leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-6xl">
              {project.title}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
              {project.summary}
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((tItem) => (
                <span
                  key={tItem}
                  className="label rounded-full border border-line px-3 py-1.5 text-[10px] text-ink-muted"
                >
                  {tItem}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {project.stats.map((s) => (
                <div key={s.label} className="rounded-lg border border-line bg-paper-deep/40 p-5">
                  <div className={cn("font-display text-2xl tracking-tight sm:text-3xl", t.text)}>
                    {s.value}
                  </div>
                  <p className="mt-2 text-xs text-ink-muted">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <ProjectVisual
              visual={project.visual}
              toneKey={project.tone}
              className="mt-10 h-64 md:h-80"
            />
          </Reveal>

          {project.flow ? (
            <Reveal delay={0.3}>
              <div className="mt-14">
                <p className="label mb-6 text-[11px] text-ink-faint">
                  {project.slug === "galaxy-crm" ? "System architecture" : "How this works"}
                </p>
                <CaseStudyFlow steps={project.flow} toneKey={project.tone} />
              </div>
            </Reveal>
          ) : null}

          <div className="mt-20 divide-y divide-line border-t border-line">
            {project.sections.map((s, i) => (
              <Reveal key={s.heading} delay={0.04 * i}>
                <div className="grid gap-4 py-10 md:grid-cols-[220px_1fr] md:gap-10">
                  <h2 className="label text-[12px] text-ink-faint">{s.heading}</h2>
                  <div className="max-w-2xl space-y-4">
                    {s.body.map((p, pi) => (
                      <p key={pi} className="text-base leading-relaxed text-ink-soft">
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
                <p className="label mb-4 text-[11px] text-ink-faint">
                  Prioritization framework applied
                </p>
                <div className="grid gap-3 sm:grid-cols-4">
                  {["Reach", "Impact", "Confidence", "Effort"].map((f) => (
                    <div
                      key={f}
                      className={cn("rounded-lg border bg-paper-deep/40 p-4 text-center", t.borderSoft)}
                    >
                      <span className={cn("label text-[11px]", t.text)}>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ) : null}

          <Reveal>
            <Link
              href={`/projects/${next.slug}`}
              data-cursor="next →"
              className="group mb-24 flex items-center justify-between gap-6 rounded-2xl border border-line bg-paper-deep/40 p-8 transition-colors duration-300 hover:border-ink/30"
            >
              <div>
                <p className="label text-[11px] text-ink-faint">Next project</p>
                <p className="font-display mt-2 text-2xl italic tracking-tight text-ink">
                  {next.title}
                </p>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-ink-faint transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink" />
            </Link>
          </Reveal>
        </Container>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
