import { school } from "@/data/experience";
import { profile } from "@/data/portfolio";
import { biography, professionalProfiles, publicName } from "@/data/identity";
import { projects, type Project } from "@/data/projects";

export const siteName = publicName;
export const homeTitle = `${siteName} | ${profile.profession}`;
export const description = `Portofolio resmi ${publicName}, mahasiswa ${school[0][2]} di ${school[0][4]}. Jelajahi proyek web, aplikasi mobile, desain UI/UX, dan pengalaman Pieter.`;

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
  "@id": siteUrl("#person"),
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
        name: homeTitle,
        description,
        url: profile.url,
        inLanguage: "id",
        isPartOf: { "@id": websiteId },
        mainEntity: {
          ...person,
          mainEntityOfPage: { "@id": siteUrl("#profile") },
          knowsAbout: [
            "Software Engineering",
            "Web Development",
            "Mobile Application Development",
            "UI/UX Design",
            "Systems Analysis",
            "AI Integration",
          ],
          alternateName: [profile.initials, ...profile.alternateNames],
          image: siteUrl(profile.photo),
          jobTitle: profile.profession,
          description: biography.id,
          homeLocation: { "@type": "Place", name: profile.location },
          affiliation: { "@type": "CollegeOrUniversity", name: university },
          alumniOf: { "@type": "HighSchool", name: highSchool },
          sameAs: professionalProfiles,
        },
        hasPart: projects.map((project) => ({
          "@type": "WebPage",
          "@id": projectUrls(project).url + "#page",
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
    "@id": url + "#page",
    url,
    name,
    description: project.description.id,
    inLanguage: "id",
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: siteName, item: profile.url },
        { "@type": "ListItem", position: 2, name, item: url },
      ],
    },
    isPartOf: {
      "@type": "WebSite",
      "@id": websiteId,
      url: profile.url,
      name: `Portofolio ${profile.name}`,
    },
    author: person,
    mainEntity: {
      "@type": "CreativeWork",
      "@id": url + "#project",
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
