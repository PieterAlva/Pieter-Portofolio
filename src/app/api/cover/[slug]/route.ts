import { projects } from "@/data/projects";
import { google } from "@/lib/google";
export async function GET(
  _: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project || process.env.NEXT_PUBLIC_DRIVE_COVERS !== "1")
    return new Response(null, { status: 404 });
  try {
    const result = await google({ action: "cover", name: project.file }, 8000);
    if (!result.ok || !result.image) throw Error();
    const bytes = Buffer.from(result.image, "base64");
    if (bytes.toString("ascii", 8, 12) !== "WEBP") throw Error();
    return new Response(new Uint8Array(bytes), {
      headers: {
        "Content-Type": "image/webp",
        "Cache-Control":
          "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response(null, {
      status: 307,
      headers: {
        Location: "/images/projects/" + project.file,
        "Cache-Control": "public, max-age=300",
      },
    });
  }
}
