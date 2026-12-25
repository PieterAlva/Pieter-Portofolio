import { school } from "@/data/experience";
import { contact, profile } from "@/data/portfolio";
import { projects, type Project } from "@/data/projects";

export const siteName = `${profile.name} (${profile.initials})`;
export const description =
  `Portofolio resmi ${siteName}, frontend developer dan web designer di Surakarta. Temukan proyek web, aplikasi mobile, game, CV, dan kontak Pieter.`;

export function siteUrl(path: string) {
  return new URL(path, profile.url).href;
}

export function projectUrls(project: Project) {
  return {
    url: siteUrl(`/projects/${project.slug}`),
    image: siteUrl(`/images/projects/${project.file}`),
  };
}

const websiteId = siteUrl("#website");
const person = {
  "@type": "Person",
  "@id": siteUrl("#bio-data"),
  name: profile.name,
  url: profile.url,
};

export function profileSchema() {
  const university = school[0][4];
  const highSchool = school[1][4];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: `Portofolio ${profile.name}`,
        alternateName: [siteName, new URL(profile.url).hostname],
        description,
        about: { "@id": person["@id"] },
        url: profile.url,
        publisher: { "@id": person["@id"] },
      },
      {
        "@type": "ProfilePage",
        "@id": siteUrl("#profile"),
        name: `Portofolio ${siteName}`,
        description,
        url: profile.url,
        inLanguage: "id",
        isPartOf: { "@id": websiteId },
        mainEntity: {
          ...person,
          mainEntityOfPage: { "@id": siteUrl("#profile") },
          knowsAbout: [...new Set(projects.flatMap((p) => p.stack))],
          alternateName: [
            profile.initials,
            "Pieter",
            "Alva",
            "Pradana",
            "Pieter Alva",
            "Alva Pradana",
            "Pieter Pradana",
          ],
          image: siteUrl(profile.photo),
          jobTitle: profile.profession,
          description: `${siteName} adalah frontend developer dan web designer di Surakarta, serta mahasiswa Rekayasa Perangkat Lunak di ${university}.`,
          homeLocation: { "@type": "City", name: "Surakarta" },
          affiliation: { "@type": "CollegeOrUniversity", name: university },
          alumniOf: { "@type": "HighSchool", name: highSchool },
          sameAs: [contact.linkedin, contact.instagram],
        },
        hasPart: projects.map((project) => ({
          "@type": "WebPage",
          name: project.title.id,
          url: projectUrls(project).url,
          author: { "@id": person["@id"] },
        })),
      },
    ],
  };
}

export function projectSchema(project: Project) {
  const { url, image } = projectUrls(project);
  const name = project.title.id;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url,
    name,
    inLanguage: "id",
    isPartOf: {
      "@type": "WebSite",
      "@id": websiteId,
      url: profile.url,
      name: `Portofolio ${profile.name}`,
    },
    author: person,
    mainEntity: {
      "@type": "CreativeWork",
      name,
      url,
      image,
      description: project.description.id,
      genre: project.category,
      keywords: project.stack,
      contributor: { "@id": person["@id"] },
    },
  };
}
