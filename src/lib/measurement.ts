// Only fixed event names and broad page groups reach the aggregate counter.
export type Action =
  | "visit"
  | "resume"
  | "play"
  | "completed"
  | "race_completed"
  | "contact"
  | "email_draft"
  | "inquiry"
  | "github"
  | "demo"
  | "hook";
let source = "other";
export function track(event: Action) {
  if (
    navigator.doNotTrack === "1" ||
    (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl
  )
    return;
  if (!navigator.sendBeacon) return;
  const page = location.pathname.startsWith("/creative")
    ? "creative"
    : location.pathname.startsWith("/projects/")
      ? "project"
      : "engineering";
  const tag = new URLSearchParams(location.search).get("src");
  if (tag && ["linkedin", "onlinejobs", "github", "resume", "jobstreet"].includes(tag)) source = tag;
  try {
    navigator.sendBeacon(
      "/api/measure",
      new Blob([JSON.stringify({ event, page, source })], { type: "application/json" }),
    );
  } catch {
    /* Optional metrics must never interrupt the action. */
  }
}
