import type { ChatInput } from "./chat";
import { language } from "./portfolio";
import { conceptNotes } from "./reference";

// Only send cues derived from the scoped question. Do not use a generated
// answer as a source of facts or repeat the user's text as an instruction.
export function guidance(input: ChatInput) {
  const q = input.messages.at(-1)!.content;
  const en = language(q, input.lang) === "en";
  const notes =
    conceptNotes(q, en) ||
    conceptNotes(input.messages.at(-3)?.content ?? "", en);
  const tips = [
    en
      ? "Answer the latest request in English unless another language is requested. Give the answer first. Cover every part. Ask one specific question if essential information is missing."
      : "Jawab permintaan terakhir dalam bahasa Indonesia kecuali diminta bahasa lain. Berikan jawaban inti dahulu. Jawab semua bagian. Jika informasi penting kurang, ajukan satu pertanyaan yang spesifik.",
  ];
  if (
    /\b(beda(?:nya)?|perbedaan|bandingkan|vs|versus|compare|difference)\b/i.test(
      q,
    )
  )
    tips.push(
      en
        ? "Compare both sides on the same criteria with an example."
        : "Bandingkan keduanya dari aspek yang sama dan beri contoh konkret.",
    );
  if (/\b(kode|code|fungsi|function|program|script|query)\b/i.test(q))
    tips.push(
      en
        ? "For code, use the requested language and a complete, minimal example in a fenced code block."
        : "Untuk permintaan kode, gunakan bahasa yang diminta dan contoh utuh, singkat, dalam blok kode Markdown.",
    );
  if (/\b(cara|langkah|tutorial|how (to|do|can))\b/i.test(q))
    tips.push(
      en
        ? "Give ordered steps for a procedure."
        : "Untuk panduan, susun langkah yang dapat diikuti secara berurutan.",
    );
  if (notes)
    tips.push((en ? "Relevant terms" : "Istilah terkait") + "\n" + notes);
  return tips.join("\n");
}
