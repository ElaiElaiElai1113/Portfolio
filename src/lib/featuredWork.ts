import {
  Layers,
  ShieldCheck,
  Database,
  Check,
  FileText,
  Workflow,
  ArrowLeftRight,
  RotateCcw,
  Search,
} from "lucide-react";
import projects from "@/data/projects.json";

export const published = projects.filter(
  (project) => project.status === "published",
);
export const easy = published.find((p) => p.slug === "easydrive-ecosystem")!;
export const synergy = published.find(
  (p) => p.slug === "synergize-business-group",
)!;
export const canopy = published.find((p) => p.slug === "canopy")!;
export const leadFlow = published.find((p) => p.slug === "leadflow-ai")!;
export const watch = published.find((p) => p.slug === "company-watch")!;

const source =
  watch.repo_url + "/blob/4869f0e25f8d1581a5177b667b3376b55c3d3ca7/";
export const regressionTestUrl = source + "tests/worker.test.ts#L185";
export const studies = {
  synergy: {
    label: "Sole full-stack developer · React & PostgreSQL",
    title: "Synergize Business Group",
    intro:
      "I built a private marketplace where businesses exchange services for credit. If a request times out, the member needs to know whether their balance already changed.",
    name: "A credit adjustment",
    steps: [
      [
        Layers,
        "Request",
        "An adjustment starts with a request. The server checks whether the caller can change a balance before writing anything.",
      ],
      [
        ShieldCheck,
        "Permissions",
        "Viewing a balance and changing it require different permissions. The server enforces that distinction even when someone skips the interface.",
      ],
      [
        Database,
        "Ledger",
        "The database applies the adjustment as one operation. Repeating the same request must leave the balance unchanged after the first success.",
      ],
      [
        Check,
        "Audit trail",
        "An administrator can review the ledger entry to understand why the balance changed.",
      ],
    ],
    takeaway: "Why retries matter",
    proof:
      "A browser can lose a response after the database has already accepted a change. I put the duplicate check on the server so a second click can’t apply the same credit twice.",
    slug: "synergize-business-group",
    links: [["Visit Synergize", synergy.live_url!]],
  },
  draft: {
    label: "Learning platform · Team contribution",
    title: "Recovering an interrupted save",
    intro:
      "A learner loses connection right after saving a draft. I helped the team handle overlapping edits, delayed responses and changes of account.",
    name: "A save with no confirmation",
    steps: [
      [
        FileText,
        "Edit",
        "The editor still holds the member’s changes when the save starts. Losing them could erase the only copy.",
      ],
      [
        Workflow,
        "Disconnect",
        "The connection drops before confirmation. The database might already have accepted the write.",
      ],
      [
        ShieldCheck,
        "Check account",
        "Before recovering a draft, check which member is active. A late response from a previous account must never replace the current member’s work.",
      ],
      [
        Check,
        "Recover",
        "Recover the correct draft for this member while protecting newer edits from an older save.",
      ],
    ],
    takeaway: "What we verified",
    proof:
      "Six local PostgreSQL checks passed, including tests for overlapping saves and denied writes. The team merged the change into development.",
    slug: canopy.slug,
    links: [["Team experience", "/experience#learning-platform"]],
  },
  watch: {
    label: "Company Watch · Independent open source",
    title: "Keeping a reliable history",
    intro:
      "I built a research inbox for company announcements. The feed needs to distinguish an unchanged post from a genuine return to an earlier version.",
    name: "A post changes, then reverts",
    steps: [
      [
        FileText,
        "Version A",
        "A company publishes its booking rules. The feed URL and entry ID identify the post. The inbox saves its first revision.",
      ],
      [
        ArrowLeftRight,
        "Repeat A",
        "The next scan finds the same title, summary and link. The database keeps one revision and preserves the saved decision.",
      ],
      [
        Database,
        "Version B",
        "The company adds group bookings. A transaction records the changed version along with the previous announcement.",
      ],
      [
        RotateCcw,
        "Back to A",
        "When the original text returns, the previous revision is B. Recording A again preserves all three versions in the history.",
      ],
    ],
    takeaway: "Inspect the implementation",
    proof:
      "The regression test covers overlapping checks, a failed refresh, reopening the database and a reversal. The hosted demo uses fictional feed data.",
    slug: "company-watch",
    links: [
      ["Try feed demo", watch.live_url!],
      ["Storage code", source + "server/store.ts#L117-L155"],
      ["Regression test", regressionTestUrl],
    ],
  },
  easy: {
    label: "EasyDrive Canada · Client work",
    title: "Two listings, one stock number",
    intro:
      "A dealer’s inventory update could overwrite the wrong listing when two vehicles share a stock number. I added checks for duplicates and missing information during synchronization.",
    name: "Illustrative inventory check",
    steps: [
      [
        FileText,
        "Read listing",
        "The example starts with a saved vehicle and a new record from the inventory feed.",
      ],
      [
        Search,
        "Validate",
        "Missing fields leave the example without enough information to compare records. Hold incomplete listings for review.",
      ],
      [
        ArrowLeftRight,
        "Compare",
        "Check the source paths as well as the stock numbers. Stock numbers can be reused across different listings.",
      ],
      [
        ShieldCheck,
        "Decide",
        "Keep records with different paths separate in this example. When identifiers conflict, ask for review before applying a change.",
      ],
    ],
    takeaway: "What I tested",
    proof:
      "A regression test checks that a stock number alone cannot trigger a match between listings from different source URLs. I also wrote Playwright tests for dealer appointments.",
    slug: "easydrive-ecosystem",
    links: [["Visit EasyDrive", easy.live_url!]],
  },
} as const;
export type Study = keyof typeof studies;
