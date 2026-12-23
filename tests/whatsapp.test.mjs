import test from "node:test";
import assert from "node:assert/strict";
import { notifyOwner } from "../src/lib/whatsapp.ts";

const config = { PINGWA_KEY: "test-only" };

test("the verified owner gets the exact alert without visitor data", async () => {
  const id = crypto.randomUUID();
  let request;
  const status = await notifyOwner(id, config, async (url, init) => {
    request = { url, init };
    return Response.json({ id: "test", status: "queued" }, {status: 202});
  });
  assert.equal(status, "accepted");
  assert.equal(request.url, "https://pingwa.dev/v1/notify");
  assert.equal(request.init.headers.Authorization, "Bearer test-only");
  assert.equal(request.init.headers["Idempotency-Key"], "portfolio-" + id);
  assert.deepEqual(JSON.parse(request.init.body), {
    text: "Ada Info Dari Database Google Sheets Portofolio WEB Pieter",
  });
});

test("missing key, rate limits and network failures do not break the form", async () => {
  let calls = 0;
  const fail = async () => { calls++; throw Error("offline"); };
  assert.equal(await notifyOwner("id", {}, fail), "disabled");
  assert.equal(calls, 0);
  assert.equal(await notifyOwner("id", config, fail), "failed");
  assert.equal(calls, 1);
  for (const [status, expected] of [[429,"limited"], [401,"failed"], [503,"failed"]]) {
    assert.equal(await notifyOwner("id", config, async () => new Response(null, {status})), expected);
  }
});
