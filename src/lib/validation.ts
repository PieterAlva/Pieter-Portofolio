export const maxBytes = 2 * 1024 * 1024;
export const limits = { name: 100, email: 254, phone: 25, subject: 160, message: 4000 };
export const fields = Object.keys(limits) as (keyof typeof limits)[];
export function validPhone(value: string) {
  const number = value.trim();
  return !number || (
    number.length <= limits.phone &&
    /^\+?[\d ()-]+$/.test(number) &&
    /^\+?\d{8,15}$/.test(number.replace(/[ ()-]/g, ""))
  );
}
export function validate(form: FormData) {
  const values = { name: "", email: "", phone: "", subject: "", message: "" };
  for (const key of fields) {
    const value = form.get(key);
    if (key === "phone" && value === null) continue;
    if (typeof value !== "string" || form.getAll(key).length !== 1) return null;
    if (key === "phone" && !validPhone(value)) return null;
    const clean = value.trim().normalize("NFC");
    if (
      (!clean && key !== "phone") ||
      clean.length > limits[key] ||
      /[\p{Cc}]/u.test(
        key === "message" ? clean.replace(/[\r\n\t]/g, "") : clean,
      )
    )
      return null;
    values[key] = clean;
  }
  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) ||
    values.message.length < 5 ||
    values.name.length < 2
  )
    return null;
  return values;
}

// The Apps Script inbox has a fixed set of columns.
export function inboxFields({ phone, message, ...rest }: NonNullable<ReturnType<typeof validate>>) {
  return { ...rest, message: phone ? `HP/WhatsApp: ${phone}\n\n${message}` : message };
}
