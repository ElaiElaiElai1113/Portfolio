import { ChevronDown, ListChecks } from "lucide-react";

const notes: Record<string, [string, string]> = {
  pvdocs: [
    "Eight sample jobs in two local portal simulations",
    "Three FormBay and five GreenDeal examples each created one record with matching details. In separate tests, I simulated a timeout after Create in each portal. Neither test sent another create request. These tests used local fixtures.",
  ],
  "innerfire-co": [
    "A staging order and two refunds",
    "I followed Shopify webhooks from a partial refund through the remaining refund. The app reversed only the newly refunded amount each time. I used a test payment gateway.",
  ],
  "internal-operations": [
    "Approvals and signup reporting",
    "In a local database test, a worker resubmitted a timesheet while an admin was reviewing it. The database rejected the outdated approval, accepted the new version once and left the next pay period untouched. Separate tests covered KPI corrections and signup counts.",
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
    "In an isolated PostgreSQL test, two 80-credit orders competed for 100 credits. Only one posted. A retry left the second order unposted. In desktop and mobile browser tests, I simulated a changed order. The seller saw a warning instead of a false confirmation.",
  ],
};
export function VerificationNote({ slug }: { slug: string }) {
  const note = notes[slug];
  if (!note) return null;
  return (
    <details
      className="verification10"
      open={slug === "synergize-business-group" || slug === "internal-operations"}
    >
      <summary>
        <ListChecks size={20} />
        What I verified
        <ChevronDown size={18} />
      </summary>
      <h3>{note[0]}</h3>
      <p>{note[1]}</p>
    </details>
  );
}
