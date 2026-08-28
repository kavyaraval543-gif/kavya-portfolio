import { Hero } from "@/components/Hero";
import { Metrics } from "@/components/Metrics";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Workflow } from "@/components/Workflow";
import { Skills } from "@/components/Skills";
import { Leadership } from "@/components/Leadership";
import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Metrics />
      <Experience />
      <Projects />
      <Workflow />
      <Skills />
      <Leadership />
      <Certifications />
      <Contact />
    </main>
  );
}
