import { Hero } from "@/components/Hero";
import { Statement } from "@/components/Statement";
import { ImpactStory } from "@/components/ImpactStory";
import { ProcessPath } from "@/components/ProcessPath";
import { FeaturedProject } from "@/components/FeaturedProject";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Workspace } from "@/components/Workspace";
import { Toolkit } from "@/components/Toolkit";
import { About } from "@/components/About";
import { Now } from "@/components/Now";
import { Leadership } from "@/components/Leadership";
import { LearningArchive } from "@/components/LearningArchive";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <main id="main" className="flex-1">
        <Hero />
        <Statement />
        <ImpactStory />
        <ProcessPath />
        <FeaturedProject />
        <ProjectGallery />
        <ExperienceTimeline />
        <Workspace />
        <Toolkit />
        <About />
        <Now />
        <Leadership />
        <LearningArchive />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
