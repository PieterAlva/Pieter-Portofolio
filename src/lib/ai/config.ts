function limit(value: string | undefined, fallback: number, max: number) {
  if (!value) return fallback;
  const n = Number(value);
  return Number.isSafeInteger(n) && n > 0 && n <= max ? n : 0;
}

// Server only. The client receives the boolean in agentSettings.
export function getConfig(env = process.env) {
  const key = env.AI_API_KEY?.trim() || "";
  const provider = env.AI_PROVIDER?.trim() || "openai";
  const selfHosted = provider === "qwen";
  const model = selfHosted ? "Qwen3-0.6B" : env.AI_MODEL?.trim();
  const blob =
    env.AI_QUOTA_STORE === "blob"
      ? env.BLOB_READ_WRITE_TOKEN?.trim()
      : undefined;
  const url = env.UPSTASH_REDIS_REST_URL?.trim();
  const token = env.UPSTASH_REDIS_REST_TOKEN?.trim();
  const output = limit(env.AI_MAX_OUTPUT_TOKENS, selfHosted ? 320 : 900, 4096);
  const daily = limit(
    env.AI_DAILY_REQUEST_LIMIT,
    blob ? 40 : 100,
    blob ? 50 : 100000,
  );
  if (
    env.AI_ENABLED !== "true" ||
    (!selfHosted && (provider !== "openai" || !key)) ||
    (env.AI_QUOTA_STORE === "blob" && !blob) ||
    !model ||
    !output ||
    !daily
  )
    return;
  const redis =
    url && token && /^https:\/\/[a-z0-9-]+\.upstash\.io\/?$/i.test(url)
      ? { url, token }
      : null;
  if (
    !redis &&
    !blob &&
    (env.NODE_ENV !== "development" || env.VERCEL || url || token)
  )
    return;
  return {
    key,
    model,
    output: selfHosted ? Math.min(384, output) : output,
    daily,
    redis,
    blob,
    selfHosted,
  };
}
export type Config = NonNullable<ReturnType<typeof getConfig>>;
