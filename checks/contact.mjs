import test from "node:test";
import assert from "node:assert/strict";
import handler from "../api/contact.mjs";
import measure from "../api/measure.mjs";

const origin = "https://elijahds.vercel.app";
const fields = {
  subject: "Video production",
  email: "visitor@example.org",
  message: "Please review my footage",
  name: "Test",
};
const run = async ({ method = "POST", body = fields, site = origin, api = handler } = {}) => {
  const res = {
    setHeader() {},
    status(code) {
      this.code = code;
      return this;
    },
    json(data) {
      this.data = data;
    },
    end() {},
  };
  await api({ method, headers: { origin: site, "content-type": "application/json" }, body }, res);
  return res;
};

test("direct delivery fails closed, previews locally and mocks the provider", async (t) => {
  delete process.env.RESEND_API_KEY;
  delete process.env.PORTFOLIO_FROM;
  delete process.env.VERCEL;
  delete process.env.PORTFOLIO_LOCAL_TEST;
  const requests = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    requests.push({ url, options });
    return { ok: requests.length !== 1, json: async () => ({ id: "test" }) };
  });
  assert.equal((await run({ method: "GET" })).data.mode, "draft");
  assert.equal((await run()).code, 503);
  process.env.PORTFOLIO_LOCAL_TEST = "1";
  assert.equal((await run({ site: "http://127.0.0.1:4426" })).data.preview, true);
  process.env.VERCEL = "1";
  assert.equal((await run()).code, 503);
  process.env.RESEND_API_KEY = "test";
  process.env.PORTFOLIO_FROM = "test@example.org";
  assert.equal((await run({ site: "https://example.org" })).code, 403);
  for (const patch of [
    { website: "trap" },
    { email: "a@b.com\nTo: c@d.com" },
    { message: "" },
    { email: "a@b@c.com" },
    { subject: "Hi\nBcc: other" },
  ]) {
    assert.equal((await run({ body: { ...fields, ...patch } })).code, 400);
  }
  assert.equal(requests.length, 0);
  assert.equal((await run()).code, 502);
  assert.equal((await run({ body: { ...fields, to: "other@example.org" } })).data.accepted, true);
  const [a, b] = requests;
  assert.equal(a.options.headers["Idempotency-Key"], b.options.headers["Idempotency-Key"]);
  const data = JSON.parse(b.options.body);
  assert.deepEqual(data.to, ["elaidelossantos05@gmail.com"]);
  assert.equal(data.reply_to, fields.email);
  for (let i = 0; i < 3; i++) assert.equal((await run()).code, 200);
  assert.equal((await run()).code, 429);
  assert.equal(requests.length, 5);
});

test("metrics exclude non-allowlisted fields and reject unknown event names", async (t) => {
  const log = t.mock.method(console, "info", () => {});
  const values = { event: "play", page: "creative", source: "other" };
  assert.equal((await run({ api: measure, body: { ...fields, ...values } })).code, 204);
  assert.equal((await run({ api: measure, body: { ...values, event: "other" } })).code, 400);
  assert.equal(log.mock.calls.length, 1);
  assert.deepEqual(JSON.parse(log.mock.calls[0].arguments[0]), { metric: "portfolio.v1", ...values });
});
