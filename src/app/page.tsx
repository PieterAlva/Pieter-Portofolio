import { CertificatesSection } from "@/components/CertificatesSection";
import { HeroSection } from "@/components/HeroSection";
import { BioSection } from "@/components/BioSection";
import { TechStackSection } from "@/components/TechStackSection";
import { ProjectArchiveSection } from "@/components/ProjectArchiveSection";
import { EducationTimelineSection } from "@/components/EducationTimelineSection";
import { CommsSection } from "@/components/CommsSection";
import { JsonLd } from "@/components/JsonLd";
import { profileSchema } from "@/lib/seo";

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
      <JsonLd data={profileSchema()} />
    </main>
  );
}
