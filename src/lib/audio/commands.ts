export type Track = { title: string; artist: string; url: string };

export function normalize(text: string) {
  return text
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export function matches(track: Track, query: string) {
  const haystack = normalize(track.title + " " + track.artist);
  return normalize(query)
    .split(" ")
    .every((word) => haystack.includes(word));
}

// Distinguish no wake phrase (null) from a wake phrase followed by a pause ("").
export function wakeCommand(phrase: string, armed = false) {
  const trimmed = phrase.trim();
  const trigger =
    /^(?:oke(?:y)?|okay|ok)(?:[,\s.!-]+)(?:pieter|peter|piter)\b[,\s.!?-]*/i;
  return trigger.test(trimmed)
    ? trimmed.replace(trigger, "")
    : armed
      ? trimmed
      : null;
}

export function command(raw: string) {
  const input = normalize(raw)
    .replace(/^(tolong|please)\s+/, "")
    .replace(/\s+(please|dong)$/, "");
  if (
    /^(pause|jeda(?:kan)?|berhenti(?:kan)?|hentikan|stop)( (musik|lagu|music|song|the music)(nya)?)?$/.test(
      input,
    )
  )
    return { kind: "pause" } as const;
  if (
    /^(?:putar(?:kan)? )?(?:(?:lagu|musik) )?(?:lanjut ke lagu berikutnya|berikutnya|selanjutnya|next|skip)(?: (?:song|track|lagu))?$/.test(
      input,
    )
  )
    return { kind: "next" } as const;
  if (
    /^(?:(?:lagu|musik) )?(?:sebelumnya|previous|prev)( (?:song|track|lagu))?$/.test(
      input,
    )
  )
    return { kind: "prev" } as const;
  if (
    /^(?:naikkan|besarkan|keraskan|tambah|tinggikan)(?: (?:volume|suara|musik)(?:nya)?)?$|^(?:louder|volume up|turn it up)$/.test(
      input,
    )
  )
    return { kind: "volume", delta: 0.1 } as const;
  if (
    /^(?:turunkan|kecilkan|pelankan|kurangi)(?: (?:volume|suara|musik)(?:nya)?)?$|^(?:quieter|volume down|turn it down)$/.test(
      input,
    )
  )
    return { kind: "volume", delta: -0.1 } as const;
  const volume = input.match(
    /^(?:(?:atur|set) )?volume(?:nya)? (?:ke |to )?(\d{1,3})(?: persen| percent)?$/,
  );
  if (volume)
    return {
      kind: "volume",
      value: Math.min(100, Number(volume[1])) / 100,
    } as const;
  if (/^(?:mute|senyap|bisukan)(?: musik)?$/.test(input))
    return { kind: "mute", value: true } as const;
  if (/^(?:unmute|nyalakan suara)$/.test(input))
    return { kind: "mute", value: false } as const;
  if (/^(?:matikan asisten|stop listening|nonaktifkan asisten)$/.test(input))
    return { kind: "off" } as const;
  if (/^(?:buka musik|open music|buka pemutar musik)$/.test(input))
    return { kind: "open" } as const;
  const music = input.match(
    /^(putar(?:kan)?|mainkan|play|dengarkan|lanjutkan|resume|cari lagu|search for|search)(?: (.*))?$/,
  );
  if (music)
    return {
      kind: music[1].match(/cari|search/) ? "search" : "play",
      query: (music[2] ?? "")
        .replace(/^(?:lagu|musik|music|song)(?:nya)?(?: |$)/, "")
        .replace(/\b(dari|oleh|by)\b/g, " ")
        .replace(/\s+/g, " ")
        .trim(),
    } as const;
  // Speech services often spell Pieter phonetically in direct profile queries.
  const question = raw
    .trim()
    .replace(
      /^(siapa|who is|who’s|who's) (peter|piter)(?=[?!. ]*$)/i,
      "$1 Pieter",
    );
  return { kind: "ask", text: question } as const;
}

export function spokenText(markdown: string) {
  return markdown
    .replace(/```[^]*?```/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/[*_#>\x60~]+/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
export function timeLabel(seconds: number) {
  const s = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}
