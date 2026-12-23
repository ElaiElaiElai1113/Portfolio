import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
let running = false;
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).end();
  const cost = req.body?.cost;
  if (![40, 50, 80].includes(cost)) return res.status(400).end();
  if (running) return res.status(429).end();
  running = true;
  try {
    // Preserve import.meta.url for the workers even when the function is bundled.
    const source = pathToFileURL(resolve("public/labs/credit-race.mjs")).href;
    const { race } = await import(source);
    res.status(200).json(await race(cost));
  } catch {
    res.status(503).end();
  } finally {
    running = false;
  }
}
