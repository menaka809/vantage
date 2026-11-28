import KineticHero from "@/components/KineticHero";
import IntroReveal from "@/components/IntroReveal";
import WorkGallery from "@/components/WorkGallery";
import ServicesMarquee from "@/components/ServicesMarquee";
import About from "@/components/About";
import { ProjectVisual } from "@/components/visuals";
import { PROJECTS } from "@/lib/projects";

export default function Home() {
  return (
    <>
      {/* The reel's artwork renders here on the server and is passed in. */}
      <KineticHero
        slides={PROJECTS.map((p) => (
          <ProjectVisual key={p.slug} project={p} variant="preview" />
        ))}
      />
      <IntroReveal />
      <WorkGallery />
      <ServicesMarquee />
      <About />
    </>
  );
}
