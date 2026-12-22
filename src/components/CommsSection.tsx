"use client";
import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Paperclip, X } from "lucide-react";
import { usePreferences } from "./PreferencesProvider";
import { Socials } from "./BrandIcons";
import { fields, limits, validate, maxBytes } from "@/lib/validation";
const labels = {
  name: ["Nama lengkap", "Full name"],
  email: ["Alamat email", "Email address"],
  subject: ["Subjek", "Subject"],
  message: ["Pesan", "Message"],
};
const result = {
  invalid: [
    "Isi semua kolom. Gunakan nama minimal 2 karakter, email yang valid, dan pesan minimal 5 karakter.",
    "Complete all fields with a name of at least 2 characters, a valid email and a message of at least 5 characters.",
  ],
  image: [
    "Gunakan JPG, PNG, atau WebP hingga 2 MB, maksimal 6.000 piksel per sisi dan 16 megapiksel.",
    "Choose a JPG, PNG or WebP up to 2 MB, 6,000 pixels per side and 16 megapixels.",
  ],
  limit: [
    "Terlalu banyak percobaan. Coba lagi dalam 10 menit.",
    "Too many attempts. Try again in 10 minutes.",
  ],
  error: [
    "Pengiriman belum terkonfirmasi. Coba lagi atau hubungi saya melalui email.",
    "Delivery hasn’t been confirmed. Try again or contact me by email.",
  ],
  success: [
    "Terima kasih, pesan Anda berhasil dikirim.",
    "Thanks, your message has been sent.",
  ],
};
export function CommsSection() {
  const { en } = usePreferences(),
    lang = en ? 1 : 0;
  const [status, setStatus] = useState<keyof typeof result | null>(null);
  const [busy, setBusy] = useState(false);
  const [file, setFile] = useState("");
  const upload = useRef<HTMLInputElement>(null);
  const id = useRef("");
  const locked = useRef(false);
  function changed() {
    setStatus(null);
    id.current = "";
  }
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!validate(data)) {
      setStatus("invalid");
      return;
    }
    const image = upload.current?.files?.[0];
    if (
      image &&
      (image.size > maxBytes ||
        !image.size ||
        !["image/jpeg", "image/png", "image/webp"].includes(image.type))
    ) {
      setStatus("image");
      return;
    }
    locked.current = true;
    setBusy(true);
    setStatus(null);
    try {
      id.current ||= crypto.randomUUID();
      data.set("id", id.current);
      const response = await fetch("/api/contact", {
        method: "POST",
        body: data,
        signal: AbortSignal.timeout(25000),
      });
      if (!response.ok) {
        setStatus(
          response.status === 429
            ? "limit"
            : [413, 422].includes(response.status)
              ? "image"
              : response.status === 400
                ? "invalid"
                : "error",
        );
        return;
      }
      const body = await response.json();
      if (body.ok !== true || body.id !== id.current) throw Error();
      form.reset();
      id.current = "";
      setFile("");
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      locked.current = false;
      setBusy(false);
    }
  }
  return (
    <section className="band" id="comms">
      <div className="wrap section contact">
        <div>
          <h2>
            {en ? "Let’s connect" : "Mari terhubung"}
            <span>.</span>
          </h2>
          <p>
            {en
              ? "I’m open to internships, project collaborations and conversations about app development and interface design."
              : "Saya terbuka untuk kesempatan magang, kolaborasi proyek, maupun diskusi seputar pengembangan aplikasi dan desain antarmuka."}
          </p>
          <Socials labels />
        </div>
        <form onSubmit={send} onChange={changed} noValidate>
          <fieldset disabled={busy}>
            <input
              type="text"
              className="trap"
              aria-hidden
              name="website"
              tabIndex={-1}
              autoComplete="off"
            />
            {fields.map((key) => (
              <label key={key}>
                {labels[key][lang]}
                {key === "message" ? (
                  <textarea
                    name={key}
                    maxLength={limits[key]}
                    rows={5}
                    required
                  />
                ) : (
                  <input
                    name={key}
                    autoComplete={key === "subject" ? "off" : key}
                    type={key === "email" ? "email" : "text"}
                    required
                    maxLength={limits[key]}
                  />
                )}
              </label>
            ))}
            <div className="attachment">
              <label>
                <Paperclip size={17} />
                {file ||
                  (en
                    ? "Attach image (optional)"
                    : "Lampirkan gambar (opsional)")}
                <input
                  ref={upload}
                  name="image"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(event) =>
                    setFile(event.target.files?.[0]?.name || "")
                  }
                />
              </label>
              {file && (
                <button
                  type="button"
                  aria-label={en ? "Remove" : "Hapus"}
                  onClick={() => {
                    if (upload.current) upload.current.value = "";
                    setFile("");
                    changed();
                  }}
                >
                  <X />
                </button>
              )}
            </div>
            <small>JPG, PNG, WebP · 2 MB</small>
            <button className="btn">
              {busy
                ? en
                  ? "Sending…"
                  : "Mengirim…"
                : en
                  ? "Send message"
                  : "Kirim Pesan"}
              <ArrowUpRight />
            </button>
          </fieldset>
          <p role="status" aria-live="polite">
            {status && result[status][lang]}
          </p>
        </form>
      </div>
    </section>
  );
}
