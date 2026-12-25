import { createHmac } from "node:crypto";
import { get, put, BlobPreconditionFailedError } from "@vercel/blob";
import type { Config } from "./config";

const perMinute = 6;
// Reserve both quotas atomically, including across concurrent serverless instances.
const reserve = `
if tonumber(redis.call('GET', KEYS[1]) or '0') >= tonumber(ARGV[1]) then return 0 end
if tonumber(redis.call('GET', KEYS[2]) or '0') >= tonumber(ARGV[2]) then return 0 end
if redis.call('INCR', KEYS[1]) == 1 then redis.call('EXPIRE', KEYS[1], 90) end
if redis.call('INCR', KEYS[2]) == 1 then redis.call('EXPIRE', KEYS[2], 90000) end
return 1`;

type Quota = {
  day: number;
  minute: number;
  count: number;
  visitors: Record<string, number>;
};

// One private object for this low-volume site. The ETag prevents double-spending
// the same slot when two different functions read the same counter.
export async function reserveBlob(
  token: string,
  id: string,
  minute: number,
  daily: number,
  signal: AbortSignal,
  store = { get, put },
) {
  const path = "pieter-ai/quota.json";
  const day = Math.floor(minute / 1440);
  const options = { access: "private" as const, token, abortSignal: signal };
  for (let attempt = 0; attempt < 3; attempt++) {
    const current = await store.get(path, { ...options, useCache: false });
    if (current && current.statusCode !== 200) throw Error();
    const prior: Quota | null = current
      ? await new Response(current.stream).json()
      : null;
    if (
      current &&
      (!prior ||
        !Number.isSafeInteger(prior.day) ||
        !Number.isSafeInteger(prior.count) ||
        prior.count < 0 ||
        prior.day > day ||
        !Number.isSafeInteger(prior.minute) ||
        prior.minute > minute ||
        !prior.visitors ||
        typeof prior.visitors !== "object" ||
        Array.isArray(prior.visitors))
    )
      throw Error();
    const count = prior?.day === day ? prior.count : 0;
    const visitors = prior?.minute === minute ? prior.visitors : {};
    const hits = visitors[id] ?? 0;
    if (
      !Number.isSafeInteger(hits) ||
      hits < 0 ||
      hits >= perMinute ||
      count >= daily
    )
      return false;
    visitors[id] = hits + 1;
    try {
      await store.put(
        path,
        JSON.stringify({ day, minute, count: count + 1, visitors }),
        {
          ...options,
          addRandomSuffix: false,
          contentType: "application/json",
          allowOverwrite: !!current,
          ifMatch: current?.blob.etag,
        },
      );
      return true;
    } catch (error) {
      if (!(error instanceof BlobPreconditionFailedError)) throw error;
    }
  }
  return false;
}

// Only used by next dev without persistent storage.
let devMinute = 0,
  devDay = 0,
  burst = 0,
  total = 0;
export async function allow(config: Config, request: Request) {
  const minute = Math.floor(Date.now() / 60000);
  const day = Math.floor(minute / 1440);
  const ip = process.env.VERCEL
    ? request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim()
    : null;
  const id = createHmac(
    "sha256",
    config.blob || config.redis?.token || config.key,
  )
    .update(minute + ":" + (ip || "shared"))
    .digest("hex");
  if (config.blob)
    return reserveBlob(
      config.blob,
      id,
      minute,
      config.daily,
      AbortSignal.any([request.signal, AbortSignal.timeout(6000)]),
    );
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
