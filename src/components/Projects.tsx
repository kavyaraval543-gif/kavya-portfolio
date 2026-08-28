import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { ProjectCard } from "./ProjectCard";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <section id="work" className="relative py-28 md:py-36">
      <Container>
        <SectionHeading
          eyebrow="Selected work"
          title="Six systems. Six different problems."
          description="Product engineering, data analytics, risk modeling, and product strategy — each one shipped, not just presented."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} delay={(i % 3) * 0.08} />
          ))}
        </div>
      </Container>
    </section>
  );
}
