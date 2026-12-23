const actions = new Set([
  "visit",
  "resume",
  "play",
  "completed",
  "race_completed",
  "contact",
  "email_draft",
  "inquiry",
  "github",
  "demo",
  "hook",
]);
const pages = new Set(["creative", "project", "engineering"]);
const channels = new Set(["linkedin", "onlinejobs", "github", "resume", "jobstreet", "other"]);
export default function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { event, page, source } = req.body || {};
  if (!actions.has(event) || !pages.has(page) || !channels.has(source)) return res.status(400).end();
  // No raw URL, form data, contact address, cookies or identifiers in application logs.
  console.info(JSON.stringify({ metric: "portfolio.v1", event, page, source }));
  res.status(204).end();
}
