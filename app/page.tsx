import { PaperBackground } from "@/components/ui/paper-background";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { LoadingCurtain } from "@/components/ui/loading-curtain";
import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { ImpactBand } from "@/components/sections/impact-band";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Certifications } from "@/components/sections/certifications";
import { Contact, Footer } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <LoadingCurtain />
      <PaperBackground />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <ImpactBand />
        <Education />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
