"use client";
import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Paperclip, X } from "lucide-react";
import { usePreferences } from "./PreferencesProvider";
import { Socials } from "./BrandIcons";
import { SectionArt } from "./SectionArt";
import { fields, limits, validate, validPhone, requiredAttachments, maxFiles, maxBytes, chunkBytes } from "@/lib/validation";
const labels = {
  name: ["Nama lengkap", "Full name"],
  email: ["Alamat email", "Email address"],
  phone: ["Nomor HP / WhatsApp", "Phone / WhatsApp"],
  subject: ["Subjek", "Subject"],
  message: ["Pesan", "Message"],
};
const result = {
  invalid: [
    "Isi nama minimal 2 karakter, alamat email yang valid, subjek, dan pesan minimal 5 karakter.",
    "Enter a name of at least 2 characters, a valid email address, a subject and a message of at least 5 characters.",
  ],
  phone: [
    "Masukkan nomor HP atau WhatsApp dengan 8–15 digit.",
    "Enter a phone or WhatsApp number with 8–15 digits.",
  ],
  count: ["Maksimal 3 berkas. Hapus satu sebelum menambah berkas lain.", "Up to 3 files. Remove one before adding another."],
  size: ["Ukuran total berkas melebihi 15 MB.", "Files exceed the 15 MB combined limit."],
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
  const [files, setFiles] = useState<File[]>([]);
  const upload = useRef<HTMLInputElement>(null);
  const id = useRef("");
  const locked = useRef(false);
  function changed() {
    setStatus(null);
    id.current = "";
  }
  function selectFiles(next: File[]) {
    changed();
    const error = next.length > maxFiles ? "count"
      : next.reduce((total, f) => total + f.size, 0) > maxBytes ? "size"
      : next.some(f => !f.size || (f.type && !["application/pdf", "image/jpeg", "image/png", "image/webp"].includes(f.type))) ? "image"
      : null;
    const transfer = new DataTransfer();
    for (const item of error ? files : next) transfer.items.add(item);
    if (upload.current) upload.current.files = transfer.files;
    if (error) setStatus(error);
    else setFiles(next);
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
    const selected = requiredAttachments(data);
    if (!selected) {
      setStatus("image");
      upload.current?.focus();
      return;
    }
    locked.current = true;
    setBusy(true);
    setStatus(null);
    try {
      id.current ||= crypto.randomUUID();
      data.set("id", id.current);
      const image = new Blob(selected);
      if (image.size > chunkBytes) {
        const parts = Math.ceil(image.size / chunkBytes);
        for (let index = 0; index < parts; index++) {
          setProgress((en ? "Uploading " : "Mengunggah ") + (index + 1) + "/" + parts);
          const offset = index * chunkBytes;
          data.set("image", image.slice(offset, offset + chunkBytes), "chunk");
          if (index === parts - 1) {
            data.delete("part");
            data.set("parts", String(parts));
            data.set("manifest", JSON.stringify(selected.map(f => ({
              size: f.size, type: f.type || (/\.pdf$/i.test(f.name) ? "application/pdf" : /\.jpe?g$/i.test(f.name) ? "image/jpeg" : /\.png$/i.test(f.name) ? "image/png" : "image/webp"),
            }))));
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
      setFiles([]);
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
          <SectionArt scene="contact" />
        </div>
        <form onSubmit={send} onChange={changed}>
          <fieldset disabled={busy}>
            <small>{en ? "Complete all fields and attach 1 to 3 files." : "Semua kolom wajib diisi. Lampirkan 1 sampai 3 berkas."}</small>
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
                    required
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
            <div className="uploads">
              <div className="attachment">
                <label>
                  <Paperclip size={17} />
                  {en ? "Attach files" : "Lampirkan berkas"} ({files.length}/{maxFiles})
                  <input
                    ref={upload}
                    name="image"
                    type="file"
                    required
                    multiple
                    aria-describedby="upload-info"
                    accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp"
                    onChange={event => {
                      event.stopPropagation();
                      selectFiles([...files, ...Array.from(event.target.files || [])]);
                    }}
                  />
                </label>
              </div>
              <span id="upload-info" className="contact-notice">
                PDF, JPG, PNG, WebP &middot; {en ? "15 MB total maximum" : "Total maksimal 15 MB"}
              </span>
              {files.map((item, i) => (
                <div className="attachment" key={i}>
                  <span>{item.name}</span>
                  <button type="button" aria-label={(en ? "Remove " : "Hapus ") + item.name}
                    onClick={() => selectFiles(files.filter((_, index) => index !== i))}>
                    <X />
                  </button>
                </div>
              ))}
              {(status === "count" || status === "size" || status === "image") &&
                <div role="alert">{result[status][lang]}</div>}
            </div>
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
            {status && !["count", "size", "image"].includes(status) && result[status][lang]}
          </p>
        </form>
      </div>
    </section>
  );
}
