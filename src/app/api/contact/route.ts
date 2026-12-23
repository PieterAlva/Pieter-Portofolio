import { createHmac } from "node:crypto";
import { google } from "@/lib/google";
import { prepare } from "@/lib/attachment";
import { inboxFields, validate, maxBytes } from "@/lib/validation";
export const maxDuration = 30;
const attempts = new Map<string, { until: number; count: number }>();
function allow(key: string) {
  const now = Date.now();
  const bucket = attempts.get(key);
  if (bucket && bucket.until > now) return ++bucket.count <= 8;
  if (attempts.size >= 5000) {
    for (const [id, b] of attempts) if (b.until <= now) attempts.delete(id);
    if (attempts.size >= 5000) return false;
  }
  attempts.set(key, { until: now + 600000, count: 1 });
  return true;
}
const fail = (status: number) => Response.json({ ok: false }, { status });
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  const protocol = process.env.VERCEL
    ? "https:"
    : new URL(request.url).protocol;
  if (origin && origin !== protocol + "//" + host) return fail(403);
  const length = Number(request.headers.get("content-length"));
  if (!Number.isSafeInteger(length) || length < 1 || length > maxBytes + 32000)
    return fail(413);
  if (!request.headers.get("content-type")?.startsWith("multipart/form-data;"))
    return fail(415);
  const ip =
    request.headers.get("x-vercel-forwarded-for")?.split(",")[0] || "local";
  const sender = createHmac("sha256", process.env.PIETER_SECRET || "local")
    .update(ip)
    .digest("hex");
  if (!allow(sender)) return fail(429);
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail(400);
  }
  const values = validate(form);
  const id = form.get("id");
  if (
    form.get("website") ||
    !values ||
    typeof id !== "string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(
      id,
    )
  )
    return fail(400);
  const file = form.get("image");
  if (form.getAll("image").length > 1 || typeof file === "string")
    return fail(422);
  let image = "";
  if (file && (file.size || file.name)) {
    try {
      image = await prepare(file);
    } catch {
      return fail(422);
    }
  }
  try {
    const result = await google({
      ...inboxFields(values),
      id,
      sender,
      image,
      action: "message",
    });
    if (result.limited) return fail(429);
    if (result.ok !== true || result.id !== id) return fail(502);
    return Response.json({ ok: true, id });
  } catch {
    return fail(503);
  }
}
