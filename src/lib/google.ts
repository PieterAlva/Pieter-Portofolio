type Result = { ok: boolean; id?: string; image?: string; limited?: boolean; created?: boolean };
export async function google(
  data: Record<string, string | { extension: string; image: string }[]>,
  timeout = 18000,
): Promise<Result> {
  const url = process.env.PIETER_WEB_APP;
  const secret = process.env.PIETER_SECRET;
  if (
    !secret ||
    secret.length < 32 ||
    !url ||
    !/^https:\/\/script\.google\.com\/macros\/s\/[a-zA-Z0-9_-]+\/exec$/.test(
      url,
    )
  )
    throw Error("config");
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, secret }),
    signal: AbortSignal.timeout(timeout),
    cache: "no-store",
  });
  if (!response.ok) throw Error("upstream");
  return response.json();
}
