"use client";
import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Paperclip, X } from "lucide-react";
import { usePreferences } from "./PreferencesProvider";
import { Socials } from "./BrandIcons";
import { fields, limits, validate, validPhone, maxBytes, chunkBytes } from "@/lib/validation";
const labels = {
  name: ["Nama lengkap", "Full name"],
  email: ["Alamat email", "Email address"],
  phone: ["Nomor HP / WhatsApp (opsional)", "Phone / WhatsApp (optional)"],
  subject: ["Subjek", "Subject"],
  message: ["Pesan", "Message"],
};
const result = {
  invalid: [
    "Isi nama minimal 2 karakter, alamat email yang valid, subjek, dan pesan minimal 5 karakter.",
    "Enter a name of at least 2 characters, a valid email address, a subject and a message of at least 5 characters.",
  ],
  phone: [
    "Masukkan 8–15 digit untuk nomor HP atau WhatsApp, atau kosongkan kolom ini.",
    "Enter a phone or WhatsApp number with 8–15 digits, or leave this field blank.",
  ],
  image: [
    "Gunakan PDF, JPG, PNG, atau WebP yang valid hingga 15 MB. Gambar maksimal 6.000 piksel per sisi dan 16 megapiksel.",
    "Choose a valid PDF, JPG, PNG or WebP up to 15 MB. Images are limited to 6,000 pixels per side and 16 megapixels.",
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
  const [progress, setProgress] = useState("");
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
    if (!validPhone(String(data.get("phone") ?? ""))) {
      setStatus("phone");
      form.querySelector<HTMLInputElement>('[name="phone"]')?.focus();
      return;
    }
    if (!validate(data)) {
      setStatus("invalid");
      return;
    }
    const image = upload.current?.files?.[0];
    if (
      image &&
      (image.size > maxBytes ||
        !image.size ||
        (image.type && !["application/pdf", "image/jpeg", "image/png", "image/webp"].includes(image.type)))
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
      if (image && image.size > chunkBytes) {
        const parts = Math.ceil(image.size / chunkBytes);
        for (let index = 0; index < parts; index++) {
          setProgress((en ? "Uploading " : "Mengunggah ") + (index + 1) + "/" + parts);
          const offset = index * chunkBytes;
          data.set("image", image.slice(offset, offset + chunkBytes, image.type), image.name);
          if (index === parts - 1) {
            data.delete("part");
            data.set("parts", String(parts));
            break;
          }
          data.set("part", String(index));
          const staged = await fetch("/api/contact", {
            method: "POST", body: data, signal: AbortSignal.timeout(60000),
          });
          if (staged.status !== 204) {
            setStatus(staged.status === 429 ? "limit" : "error");
            return;
          }
        }
      }
      const response = await fetch("/api/contact", {
        method: "POST",
        body: data,
        signal: AbortSignal.timeout(125000),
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
      setProgress("");
      locked.current = false;
      setBusy(false);
    }
  }
  return (
    <section className="band" id="comms">
      <div className="wrap section contact">
        <div>
          <h2>
            {en ? "Contact Me" : "Hubungi Saya"}
            <span>.</span>
          </h2>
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
                ) : key === "phone" ? (
                  <input
                    name={key}
                    autoComplete="tel"
                    type="tel"
                    placeholder="+62 812 3456 7890"
                    maxLength={limits[key]}
                    aria-invalid={status === "phone"}
                    aria-describedby={status === "phone" ? "contact-status" : undefined}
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
                    ? "Attach file (optional)"
                    : "Lampirkan berkas (opsional)")}
                <input
                  ref={upload}
                  name="image"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp"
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
            <small>PDF, JPG, PNG, WebP · 15 MB</small>
            <span className="contact-notice">
              {en
                ? "Pingwa sends your name and email to Pieter in a WhatsApp notification."
                : "Pingwa mengirim nama dan email Anda ke Pieter melalui notifikasi WhatsApp."}
            </span>
            <button className="btn">
              {busy
                ? progress || (en ? "Sending…" : "Mengirim…")
                : en
                  ? "Send message"
                  : "Kirim Pesan"}
              <ArrowUpRight />
            </button>
          </fieldset>
          <p id="contact-status" role="status" aria-live="polite">
            {status && result[status][lang]}
          </p>
        </form>
      </div>
    </section>
  );
}
