import { CertificatesSection } from "@/components/CertificatesSection";
import { HeroSection } from "@/components/HeroSection";
import { BioSection } from "@/components/BioSection";
import { TechStackSection } from "@/components/TechStackSection";
import { ProjectArchiveSection } from "@/components/ProjectArchiveSection";
import { EducationTimelineSection } from "@/components/EducationTimelineSection";
import { CommsSection } from "@/components/CommsSection";

export default function Home() {
  return (
    <main id="main">
      <HeroSection />
      <BioSection />
      <TechStackSection />
      <ProjectArchiveSection />
      <EducationTimelineSection />
      <CertificatesSection />
      <CommsSection />
    </main>
  );
}
