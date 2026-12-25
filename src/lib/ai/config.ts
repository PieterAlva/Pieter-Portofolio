function limit(value: string | undefined, fallback: number, max: number) {
  if (!value) return fallback;
  const n = Number(value);
  return Number.isSafeInteger(n) && n > 0 && n <= max ? n : 0;
}

// Server only. The client receives the boolean in agentSettings.
export function getConfig(env = process.env) {
  const key = env.AI_API_KEY?.trim();
  const model = env.AI_MODEL?.trim();
  const url = env.UPSTASH_REDIS_REST_URL?.trim();
  const token = env.UPSTASH_REDIS_REST_TOKEN?.trim();
  const output = limit(env.AI_MAX_OUTPUT_TOKENS, 900, 4096);
  const daily = limit(env.AI_DAILY_REQUEST_LIMIT, 100, 100000);
  if (
    env.AI_ENABLED !== "true" ||
    (env.AI_PROVIDER || "openai") !== "openai" ||
    !key ||
    !model ||
    !output ||
    !daily
  )
    return;
  const redis =
    url && token && /^https:\/\/[a-z0-9-]+\.upstash\.io\/?$/i.test(url)
      ? { url, token }
      : null;
  if (!redis && (env.NODE_ENV !== "development" || env.VERCEL || url || token))
    return;
  return { key, model, output, daily, redis };
}
export type Config = NonNullable<ReturnType<typeof getConfig>>;
