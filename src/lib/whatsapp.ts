// Meta delivers the approved, fixed Indonesian template. No form fields are sent.
export async function notifyOwner(
  ownerUrl: string,
  config = process.env,
  send = fetch,
) {
  const token = config.WHATSAPP_ACCESS_TOKEN?.trim();
  const sender = config.WHATSAPP_PHONE_NUMBER_ID?.trim();
  if (!sender && !token) return "disabled";
  const to = /^https:\/\/wa\.me\/(\d{8,15})$/.exec(ownerUrl)?.[1];
  if (!to || !token || !sender || !/^\d+$/.test(sender)) return "failed";
  try {
    const response = await send(
      `https://graph.facebook.com/v27.0/${sender}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to,
          type: "template",
          template: {
            name: "portofolio_pieter_pesan_baru",
            language: { code: "id" },
          },
        }),
        redirect: "error",
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!response.ok) return "failed";
    const body = await response.json();
    return body.messages?.[0]?.id ? "accepted" : "failed";
  } catch {
    return "failed";
  }
}
