import sharp from "sharp";
export async function prepare(file: File) {
  if (!file.size || file.size > 2 * 1024 * 1024) throw Error("size");
  const image = sharp(Buffer.from(await file.arrayBuffer()), {
    limitInputPixels: 16000000,
    failOn: "warning",
  });
  const { format, width, height, pages } = await image.metadata();
  if (
    !["jpeg", "png", "webp"].includes(format) ||
    width > 6000 ||
    height > 6000 ||
    (pages ?? 1) > 1
  )
    throw Error("image");
  const output = await image
    .rotate()
    .resize({
      width: 1800,
      height: 1800,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 82 })
    .toBuffer();
  if (output.length > 2097152) throw Error("size");
  return output.toString("base64");
}
