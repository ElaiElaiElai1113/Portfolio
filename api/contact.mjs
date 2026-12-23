import { createHash } from "node:crypto";

const buckets = new Map();
function takeSlot(ip) {
  const now = Date.now();
  for (const [key, entry] of buckets) if (entry.until <= now) buckets.delete(key);
  if (buckets.size > 5000) return false;
  const entry = buckets.get(ip) ?? { count: 0, until: now + 600000 };
  buckets.set(ip, entry);
  return ++entry.count <= 5;
}

const recipient = "elaidelossantos05@gmail.com";
export default async function contact(req, res) {
  const preview = process.env.PORTFOLIO_LOCAL_TEST === "1" && !process.env.VERCEL;
  const enabled = Boolean(process.env.RESEND_API_KEY && process.env.PORTFOLIO_FROM);
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "GET")
    return res.status(200).json({ mode: preview ? "preview" : enabled ? "direct" : "draft" });
  if (req.method !== "POST") return res.status(405).end();
  if (!preview && !enabled) return res.status(503).end();
  const origin = req.headers.origin;
  const allowed = preview
    ? ["http://127.0.0.1:4426"]
    : ["https://elijahds.vercel.app", "https://portfolio-inky-eight-48.vercel.app"];
  if (!allowed.includes(origin) || !req.headers["content-type"]?.startsWith("application/json"))
    return res.status(403).end();
  const { name = "", email, subject, message, website } = req.body ?? {};
  if (
    website ||
    ![email, subject, message, name].every((x) => typeof x === "string") ||
    email.length > 254 ||
    !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ||
    /[\r\n,;<> ]/.test(email) ||
    subject.trim().length < 3 ||
    subject.length > 140 ||
    name.length > 100 ||
    /[\r\n]/.test(subject + name) ||
    message.trim().length < 10 ||
    message.length > 5000
  )
    return res.status(400).end();
  const payload = JSON.stringify({
    from: process.env.PORTFOLIO_FROM,
    to: [recipient],
    reply_to: email,
    subject: "Portfolio inquiry — " + subject,
    text: [name, email, "", message].join("\n"),
  });
  if (preview) return res.status(200).json({ preview: true });
  const ip = req.headers["x-real-ip"] || req.socket?.remoteAddress || "unknown";
  if (!takeSlot(ip)) return res.status(429).end();
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + process.env.RESEND_API_KEY,
        "Content-Type": "application/json",
        "Idempotency-Key": createHash("sha256").update(payload).digest("hex"),
      },
      body: payload,
      signal: AbortSignal.timeout(7500),
    });
    if (!response.ok || !(await response.json()).id) return res.status(502).end();
    return res.status(200).json({ accepted: true });
  } catch {
    return res.status(502).end();
  }
}
