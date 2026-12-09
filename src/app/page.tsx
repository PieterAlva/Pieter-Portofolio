import { BootIntro } from "@/components/BootIntro";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectArchiveSection } from "@/components/ProjectArchiveSection";
import { TinyPredatorsShowcase } from "@/components/TinyPredatorsShowcase";
import { TechStackSection } from "@/components/TechStackSection";
import { BioSection } from "@/components/BioSection";
import { EducationTimelineSection } from "@/components/EducationTimelineSection";
import { CommsSection } from "@/components/CommsSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[var(--bg-deep)] text-[var(--text-primary)]">
      <div className="bg-tech-grid pointer-events-none fixed inset-0 z-0 opacity-70" />
      <div className="bg-core-radial pointer-events-none fixed inset-0 z-0" />

      <BootIntro />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <ProjectArchiveSection />
          <TinyPredatorsShowcase />
          <TechStackSection />
          <BioSection />
          <EducationTimelineSection />
          <CommsSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
