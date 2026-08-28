import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { ProjectTile } from "./ProjectTile";
import { projects } from "@/data/projects";

const gallery = projects.filter((p) => p.slug !== "galaxy-crm");

export function ProjectGallery() {
  return (
    <section className="relative py-28 md:py-36">
      <Container>
        <div className="flex items-baseline justify-between gap-6 border-b border-line pb-6">
          <Reveal>
            <h2 className="font-display text-4xl italic tracking-tight text-ink sm:text-5xl">
              More work.
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <span className="label hidden text-[11px] text-ink-faint sm:block">05 more →</span>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-12">
          {gallery.map((project, i) => (
            <ProjectTile
              key={project.slug}
              project={project}
              wide={i === gallery.length - 1}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
