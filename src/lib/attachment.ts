import sharp from "sharp";

function checkPdf(bytes: Buffer) {
  if (!/^%PDF-(1\.[0-7]|2\.0)\s/.test(bytes.toString("latin1", 0, 12)))
    throw Error("pdf header");
  const tail = bytes.subarray(-2048).toString("latin1");
  const end = /startxref\s+(\d+)\s+%%EOF\s*$/.exec(tail);
  const offset = Number(end?.[1]);
  if (!Number.isSafeInteger(offset) || offset < 8 || offset >= bytes.length)
    throw Error("pdf trailer");
  const ref = bytes.toString("latin1", offset, offset + 512);
  if (!/^xref\s/.test(ref) && !(/^\d+\s+\d+\s+obj\b/.test(ref) && /\/Type\s*\/XRef\b/.test(ref)))
    throw Error("pdf xref");
}

export async function prepare(file: File, limit = 15 * 1024 * 1024) {
  if (!file.size || file.size > limit) throw Error("size");
  const bytes = Buffer.from(await file.arrayBuffer());
  if (file.type === "application/pdf" || (!file.type && /\.pdf$/i.test(file.name))) {
    checkPdf(bytes);
    return { extension: "pdf", image: bytes.toString("base64") };
  }
  const image = sharp(bytes, { limitInputPixels: 16000000, failOn: "warning" });
  const { format, width, height, pages } = await image.metadata();
  if (
    !["jpeg", "png", "webp"].includes(format) ||
    (file.type && file.type !== "image/" + format) ||
    width > 6000 ||
    height > 6000 ||
    (pages ?? 1) > 1
  )
    throw Error("image");
  const safe = image.rotate().resize({
    width: 1800, height: 1800, fit: "inside", withoutEnlargement: true,
  });
  const output = await safe.toBuffer();
  if (output.length > limit) throw Error("size");
  return {
    extension: format === "jpeg" ? "jpg" : format,
    image: output.toString("base64"),
  };
}

// Large batches travel as one sequence of chunks. Verify all file boundaries.
export function splitBatch(blob: Blob, manifest: string, countLimit: number) {
  const entries = JSON.parse(manifest);
  if (!Array.isArray(entries) || !entries.length || entries.length > countLimit)
    throw Error("count");
  let start = 0;
  const files = entries.map(({size, type}) => {
    if (!Number.isSafeInteger(size) || size < 1 || start + size > blob.size ||
        !["application/pdf","image/jpeg","image/png","image/webp"].includes(type))
      throw Error("entry");
    const file = new File([blob.slice(start, start + size)], "attachment", {type});
    start += size;
    return file;
  });
  if (start !== blob.size) throw Error("size");
  return files;
}
