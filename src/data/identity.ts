import { school } from "@/data/experience";
import { contact, profile } from "@/data/portfolio";

export const publicName = `${profile.name} (${profile.initials})`;
export const professionalProfiles = [contact.github, contact.linkedin];
export const biography = {
  id: `${publicName} adalah mahasiswa ${school[0][2]} di ${school[0][4]}. Pieter berfokus pada pengembangan web dan aplikasi mobile, desain UI/UX, serta analisis sistem.`,
  en: `${publicName} is a Software Engineering student at ${school[0][4]} and a frontend developer and web designer based in ${profile.location}. His work includes web and mobile apps, UI/UX design and systems analysis.`,
};
