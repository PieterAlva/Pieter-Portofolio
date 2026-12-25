import { biography, professionalProfiles, publicName } from "@/data/identity";
import { profile } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { projectUrls } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const text = [
    `# ${publicName}`,
    `> ${profile.profession}`,
    `[Portofolio resmi](${profile.url})`,
    biography.id,
    biography.en,
    "## Proyek",
    projects
      .map((p) => `- [${p.title.id}](${projectUrls(p).url})`)
      .join("\n"),
    "## Profil profesional",
    professionalProfiles
      .map((url) => `- [${new URL(url).hostname}](${url})`)
      .join("\n"),
  ].join("\n\n");
  return new Response(text + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
