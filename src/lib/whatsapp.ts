export const alertText = "Ada Info Dari Database Google Sheets Portofolio WEB Pieter";

type Sender = { name: string; email: string };

function singleLine(value: string) {
  return value.replace(/[\p{Bidi_Control}\p{Cc}\u2028\u2029]/gu, " ").trim();
}

export async function notifyOwner(
  submissionId: string,
  { name, email }: Sender,
  config = process.env,
  send = fetch,
) {
  const key = config.PINGWA_KEY?.trim();
  if (!key) return "disabled";
  try {
    const text = `${alertText}\n\nNama: ${singleLine(name)}\nEmail: ${singleLine(email)}`;
    const response = await send("https://pingwa.dev/v1/notify", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
        "Idempotency-Key": "portfolio-" + submissionId,
      },
      body: JSON.stringify({ text }),
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return response.status === 429 ? "limited" : "failed";
    const body = await response.json();
    return body.id && body.status !== "failed" ? "accepted" : "failed";
  } catch {
    return "failed";
  }
}
