// Read just the initial ID3 tag, with a filename fallback for other containers.
function size(data: Uint8Array, offset: number, sync: boolean) {
  let n = 0;
  for (let i = 0; i < 4; i++) n = n * (sync ? 128 : 256) + data[offset + i];
  return n;
}
export function id3(bytes: Uint8Array) {
  const tag: { title?: string; artist?: string } = {};
  if (
    bytes.length < 10 ||
    String.fromCharCode(...bytes.slice(0, 3)) !== "ID3" ||
    ![3, 4].includes(bytes[3]) ||
    bytes[5] & 0xc0
  )
    return tag;
  const end = Math.min(bytes.length, 10 + size(bytes, 6, true));
  for (let p = 10; p + 10 <= end;) {
    const name = String.fromCharCode(...bytes.slice(p, p + 4));
    const len = size(bytes, p + 4, bytes[3] === 4);
    p += 10;
    if (!len || p + len > end) break;
    if ((name === "TIT2" || name === "TPE1") && len < 2048) {
      const encoding = [
        "windows-1252",
        bytes[p + 1] === 0xfe ? "utf-16be" : "utf-16le",
        "utf-16be",
        "utf-8",
      ][bytes[p]];
      if (encoding) {
        const value = new TextDecoder(encoding)
          .decode(bytes.slice(p + 1, p + len))
          .split("\0")[0]
          .trim()
          .slice(0, 120);
        if (value) tag[name === "TIT2" ? "title" : "artist"] = value;
      }
    }
    p += len;
  }
  return tag;
}
export async function metadata(file: File) {
  const name = file.name.replace(/\.[^.]+$/, "");
  const pair = name.match(/^(.+?)\s+[-–—]\s+(.+)$/);
  const tag = id3(new Uint8Array(await file.slice(0, 262144).arrayBuffer()));
  return {
    title: tag.title || pair?.[2] || name,
    artist: tag.artist || pair?.[1] || "",
  };
}
