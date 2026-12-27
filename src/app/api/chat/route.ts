import { maxBytes, validInput } from "@/lib/ai/chat";
import { getConfig } from "@/lib/ai/config";
import { expertise } from "@/lib/ai/settings";
import { routeChat } from "@/lib/ai/router";
import { personalLookup } from "@/lib/ai/personal.server";
import { allow } from "@/lib/ai/rate";
import { answer } from "@/lib/ai/provider";
import { qwen } from "@/lib/ai/qwen";

export const maxDuration = 120;

async function readInput(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return;
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0,
    raw = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) return JSON.parse(raw + decoder.decode());
    bytes += value.byteLength;
    if (bytes > maxBytes) {
      void reader.cancel().catch(() => {});
      throw new RangeError();
    }
    raw += decoder.decode(value, { stream: true });
  }
}

export async function POST(request: Request) {
  const reject = (status: number) => new Response(null, { status });
  const { headers } = request;
  const protocol = process.env.VERCEL
    ? "https:"
    : new URL(request.url).protocol;
  if (
    headers.get("origin") !== protocol + "//" + headers.get("host") ||
    headers.get("sec-fetch-site") === "cross-site"
  )
    return reject(403);
  if (headers.get("content-type")?.split(";")[0].trim() !== "application/json")
    return reject(415);
  if (Number(headers.get("content-length")) > maxBytes) return reject(413);
  let input: unknown;
  try {
    input = await readInput(request);
  } catch (e) {
    return reject(e instanceof RangeError ? 413 : 400);
  }
  if (!validInput(input)) return reject(400);
  const plan = routeChat(input, expertise, personalLookup);
  if (plan.direct) {
    return new Response(
      JSON.stringify({ delta: plan.direct.text }) + '\n{"done":true}\n',
      {
        headers: {
          "Content-Type": "application/x-ndjson; charset=utf-8",
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff",
        },
      },
    );
  }
  const config = getConfig();
  if (!config) return reject(503);
  try {
    if (!(await allow(config, request))) return reject(429);
  } catch {
    return reject(503);
  }
  const { portfolio } = plan;
  if (config.selfHosted)
    return qwen(plan.input, portfolio?.text, config.output, request);
  return answer(config, plan.input, portfolio?.context, request);
}
