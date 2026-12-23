import { createHmac } from "node:crypto";
import { after } from "next/server";
import { notifyOwner } from "@/lib/whatsapp";
import { google } from "@/lib/google";
import { prepare, splitBatch } from "@/lib/attachment";
import { validate, requiredAttachments, maxFiles, maxBytes, chunkBytes } from "@/lib/validation";
export const maxDuration = 120;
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
  if (!Number.isSafeInteger(length) || length < 1 || length > chunkBytes + 32000)
    return fail(413);
  if (!request.headers.get("content-type")?.startsWith("multipart/form-data;"))
    return fail(415);
  const ip =
    request.headers.get("x-vercel-forwarded-for")?.split(",")[0] || "local";
  const sender = createHmac("sha256", process.env.PIETER_SECRET || "local")
    .update(ip)
    .digest("hex");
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
  const files = requiredAttachments(form);
  if (!files) return fail(422);
  const [file] = files;
  const part = form.get("part");
  const parts = form.get("parts");
  const manifest = form.get("manifest");
  if ((part !== null || parts !== null) && files.length !== 1) return fail(422);
  if (manifest !== null && (typeof manifest !== "string" || parts === null ||
      form.getAll("manifest").length !== 1 || manifest.length > 512)) return fail(422);
  const key = { id, sender };
  if (part !== null) {
    if (parts !== null || typeof part !== "string" || !/^[0-3]$/.test(part) ||
        file.size !== chunkBytes) return fail(400);
    if (!allow(sender + ":part:" + part)) return fail(429);
    try {
      const staged = await google({
        ...key, action: "stage", part,
        image: Buffer.from(await file.arrayBuffer()).toString("base64"),
      }, 45000);
      if (staged.limited) return fail(429);
      return staged.ok ? new Response(null, {status: 204}) : fail(502);
    } catch {
      return fail(503);
    }
  }
  if (!allow(sender)) return fail(429);
  let attachments = files;
  if (parts !== null) {
    if (typeof parts !== "string" || !/^[2-5]$/.test(parts) ||
        file.size > chunkBytes) return fail(400);
    try {
      const prefix = await Promise.all(Array.from({length: Number(parts) - 1}, async (_, i) => {
        const res = await google({...key, action: "take", part: String(i)}, 45000);
        if (!res.ok || !res.image || res.image.length !== chunkBytes * 4 / 3)
          throw Error("missing part");
        return Buffer.from(res.image, "base64");
      }));
      attachments = [new File([...prefix, file], file.name, {type: file.type})];
    } catch {
      return fail(503);
    }
  }
  const uploads = [];
  try {
    if (manifest !== null) attachments = splitBatch(attachments[0], manifest, maxFiles);
    for (const attachment of attachments) uploads.push(await prepare(attachment, maxBytes));
  } catch {
    return fail(422);
  }
  try {
    const result = await google({
      ...values,
      id,
      sender,
      attachments: uploads,
      action: "message",
    }, 65000);
    if (result.limited) return fail(429);
    if (result.ok !== true || result.id !== id) return fail(502);
    if (result.created === true) {
      after(async () => {
        const status = await notifyOwner(id, { name: values.name, email: values.email });
        console.info("WhatsApp notification", status);
      });
    }
    return Response.json({ ok: true, id });
  } catch {
    return fail(503);
  }
}
