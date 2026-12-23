import test from "node:test";
import assert from "node:assert/strict";
import { notifyOwner } from "../src/lib/whatsapp.ts";
import { contact } from "../src/data/portfolio.ts";

const config = {
  WHATSAPP_ACCESS_TOKEN: "test-only",
  WHATSAPP_PHONE_NUMBER_ID: "123456",
};

test("only the owner receives the fixed Indonesian template", async () => {
  let request;
  const status = await notifyOwner(contact.whatsapp, config, async (url, init) => {
    request = { url, init };
    return Response.json({ messages: [{ id: "wamid.test" }] });
  });
  assert.equal(status, "accepted");
  assert.equal(request.url, "https://graph.facebook.com/v27.0/123456/messages");
  assert.equal(request.init.headers.Authorization, "Bearer test-only");
  assert.deepEqual(JSON.parse(request.init.body), {
    messaging_product: "whatsapp",
    to: "6289691803389",
    type: "template",
    template: { name: "portofolio_pieter_pesan_baru", language: { code: "id" } },
  });
});

test("incomplete credentials and provider errors do not throw", async () => {
  let calls = 0;
  const fail = async () => { calls++; throw Error("offline"); };
  assert.equal(await notifyOwner(contact.whatsapp, {}, fail), "disabled");
  assert.equal(await notifyOwner(contact.whatsapp, { WHATSAPP_ACCESS_TOKEN: "t" }, fail), "failed");
  assert.equal(calls, 0);
  assert.equal(await notifyOwner(contact.whatsapp, config, fail), "failed");
  assert.equal(calls, 1);
  assert.equal(await notifyOwner(contact.whatsapp, config, async () => new Response(null, {status: 401})), "failed");
});
