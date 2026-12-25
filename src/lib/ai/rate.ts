import { createHmac } from "node:crypto";
import type { Config } from "./config";

const perMinute = 6;
// Reserve both quotas atomically, including across concurrent serverless instances.
const reserve = `
if tonumber(redis.call('GET', KEYS[1]) or '0') >= tonumber(ARGV[1]) then return 0 end
if tonumber(redis.call('GET', KEYS[2]) or '0') >= tonumber(ARGV[2]) then return 0 end
if redis.call('INCR', KEYS[1]) == 1 then redis.call('EXPIRE', KEYS[1], 90) end
if redis.call('INCR', KEYS[2]) == 1 then redis.call('EXPIRE', KEYS[2], 90000) end
return 1`;

// Only used by next dev without Redis.
let devMinute = 0,
  devDay = 0,
  burst = 0,
  total = 0;
export async function allow(config: Config, request: Request) {
  const minute = Math.floor(Date.now() / 60000);
  const day = Math.floor(minute / 1440);
  if (!config.redis) {
    if (devMinute !== minute) {
      devMinute = minute;
      burst = 0;
    }
    if (devDay !== day) {
      devDay = day;
      total = 0;
    }
    if (burst >= perMinute || total >= config.daily) return false;
    burst++;
    total++;
    return true;
  }
  const ip = process.env.VERCEL
    ? request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim()
    : null;
  const id = createHmac("sha256", config.key)
    .update(ip || "shared")
    .digest("hex");
  const result = await fetch(config.redis.url, {
    method: "POST",
    cache: "no-store",
    redirect: "error",
    headers: {
      Authorization: "Bearer " + config.redis.token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify([
      "EVAL",
      reserve,
      2,
      "{pieter-ai}:m:" + minute + ":" + id,
      "{pieter-ai}:d:" + day,
      perMinute,
      config.daily,
    ]),
    signal: AbortSignal.any([request.signal, AbortSignal.timeout(3500)]),
  });
  if (!result.ok) throw Error();
  const data = await result.json();
  if (data.result !== 1 && data.result !== 0) throw Error();
  return data.result === 1;
}
