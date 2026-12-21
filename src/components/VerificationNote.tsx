import { ChevronDown, ListChecks } from "lucide-react";

const notes: Record<string, [string, string]> = {
  "internal-operations": [
    "Approvals and signup reporting",
    "Local tests covered the submission under review, who can correct a prior KPI entry, and how signup receipts affect the subscriber count. The database checks used sample records.",
  ],
  "ai-call-review": [
    "Human corrections and scoring",
    "Unit tests covered speaker suggestions, transcript revisions and unsupported coaching claims. They check the review rules. Measuring transcription accuracy would require a separate evaluation with labeled recordings.",
  ],
  "yaya-driver": [
    "Staging and release checks",
    "Local web tests covered conflicting edits, environment settings and response headers. These checks stop before device testing and production launch.",
  ],
  stadiops: [
    "Booking regressions",
    "Component tests covered the case where the account holder and a dependent share an ID. I also checked the fallback when a dependent is removed, coach availability overrides and package limits. My role was on the web team.",
  ],
  "easydrive-ecosystem": [
    "Inventory, scheduling and quotes",
    "Local tests exercised missing prices, matching dealer records and appointment handling. I also checked monthly and biweekly calculations. This simplified example assumes zero interest.",
  ],
  "synergize-business-group": [
    "Concurrent purchases",
    "In an isolated PostgreSQL test, two accepted orders for 80 credits competed for 100 available credits. One posted and the other stayed accepted. A separate test confirmed that retrying an adjustment with the same key returned the first entry.",
  ],
};
export function VerificationNote({ slug }: { slug: string }) {
  const note = notes[slug];
  if (!note) return null;
  return (
    <details className="verification10">
      <summary>
        <ListChecks size={20} />
        What the tests cover
        <ChevronDown size={18} />
      </summary>
      <h3>{note[0]}</h3>
      <p>{note[1]}</p>
    </details>
  );
}
