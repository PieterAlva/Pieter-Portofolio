import { CertificatesSection } from "@/components/CertificatesSection";
import { HeroSection } from "@/components/HeroSection";
import { BioSection } from "@/components/BioSection";
import { TechStackSection } from "@/components/TechStackSection";
import { ProjectArchiveSection } from "@/components/ProjectArchiveSection";
import { EducationTimelineSection } from "@/components/EducationTimelineSection";
import { CommsSection } from "@/components/CommsSection";
import { siReact, siFlutter } from "simple-icons";
export default function Home() {
  return (
    <main id="main">
      <HeroSection>
        {[siReact, siFlutter].map((icon) => (
          <div key={icon.slug} className={"badge " + icon.slug} aria-hidden>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d={icon.path} />
            </svg>
          </div>
        ))}
      </HeroSection>
      <BioSection />
      <TechStackSection />
      <ProjectArchiveSection />
      <EducationTimelineSection />
      <CertificatesSection />
      <CommsSection />
    </main>
  );
}
