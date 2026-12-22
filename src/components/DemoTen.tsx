import { useState } from "react";
import { Link } from "react-router-dom";
import { RotateCcw, ArrowRight, CheckCircle2, Info } from "lucide-react";
import { ContactDialog } from "./ContactDialog";
import type { Topic } from "@/lib/inquiry";

type Screen = {
  a: string;
  b: string;
  body: string;
  actions: [string, number][];
  warn?: boolean;
};
type Case = {
  title: string;
  labels: [string, string];
  states: Screen[];
  topic: Topic;
  cta?: string;
  more?: [string, string][];
};
const demo: Record<string, Case> = {
  "internal-operations": {
    topic: "Operations · Approvals",
    title: "Which timesheet are you approving?",
    labels: ["Week of June 8", "Review status"],
    cta: "Discuss approvals",
    states: [
      {
        a: "36 hours",
        b: "In review",
        body: "Mia submitted 36 hours. You opened the request on Friday. A correction arrives while you’re reviewing it.",
        actions: [
          ["Apply correction", 1],
          ["Switch pay period", 5],
        ],
      },
      {
        a: "36 → 38 h",
        b: "View outdated",
        body: "Mia added a two-hour shift. Your open review still points to her original submission.",
        warn: true,
        actions: [
          ["Approve old version", 2],
          ["Review changes", 3],
        ],
      },
      {
        a: "38 hours",
        b: "Blocked",
        body: "Nothing was approved. The saved version changed, so the manager must check the revised hours first.",
        warn: true,
        actions: [["Review changes", 3]],
      },
      {
        a: "38 hours",
        b: "Ready",
        body: "Friday changed from 6 to 8 hours. Monday through Thursday are unchanged. You’re now reviewing the latest submission.",
        actions: [["Approve 38 hours", 4]],
      },
      {
        a: "38 hours",
        b: "Approved",
        body: "Only the revised submission was approved. The original 36-hour version remains in the history.",
        actions: [],
      },
      {
        a: "36 hours",
        b: "Still pending",
        body: "The calendar now shows June 15. The outstanding review still points to June 8, so the manager can finish it without changing this week’s hours.",
        actions: [["Open earlier week", 0]],
      },
    ],
  },
  kpi: {
    topic: "Operations · KPI changes",
    title: "Who can correct last week’s KPI?",
    labels: ["Recorded demos", "Permission"],
    states: [
      {
        a: "14",
        b: "Choose role",
        body: "One demo was counted twice. Sam owns this metric and logged the original number. Choose who tries to correct it.",
        actions: [
          ["Try as teammate", 1],
          ["Try as Sam", 2],
        ],
      },
      {
        a: "14",
        b: "Restricted",
        body: "This teammate can read the report but cannot overwrite someone else’s entry.",
        warn: true,
        actions: [["Try as Sam", 2]],
      },
      {
        a: "14",
        b: "Allowed",
        body: "Sam owns the metric and created this entry. The correction can be saved.",
        actions: [["Remove duplicate", 3]],
      },
      {
        a: "13",
        b: "Corrected",
        body: "The weekly report now uses 13 completed demos.",
        actions: [],
      },
    ],
  },
  "yaya-driver": {
    topic: "Yaya & Driver · Offers",
    title: "An offer changed mid-reply",
    labels: ["Offer", "Conversation"],
    cta: "Discuss offers",
    states: [
      {
        a: "Private",
        b: "Locked",
        body: "Lina has published a worker profile. The employer’s account must be reviewed before sending her a private offer.",
        actions: [["Approve employer", 1]],
      },
      {
        a: "Monday",
        b: "Draft reply",
        body: "Lina starts a reply about Monday’s shift. The employer changes the offer before she responds.",
        actions: [
          ["Move to Tuesday", 2],
          ["Accept Monday", 4],
        ],
      },
      {
        a: "Tuesday",
        b: "Draft saved",
        body: "Lina still sees Monday in the older view. Try accepting the original offer.",
        actions: [
          ["Accept old offer", 3],
          ["Review Tuesday", 5],
        ],
      },
      {
        a: "Tuesday",
        b: "Blocked",
        body: "The offer changed. Nothing was accepted, and Lina can still edit her draft.",
        warn: true,
        actions: [["Review Tuesday", 5]],
      },
      {
        a: "Monday",
        b: "Accepted",
        body: "The accepted shift matches the offer Lina reviewed.",
        actions: [],
      },
      {
        a: "Tuesday",
        b: "In review",
        body: "Lina sees the revised date alongside her saved draft. She can respond to the updated terms.",
        actions: [["Accept Tuesday", 6]],
      },
      {
        a: "Tuesday",
        b: "Accepted",
        body: "Both parties now see Tuesday. Monday’s offer was never accepted.",
        actions: [],
      },
    ],
  },
  slot: {
    topic: "EasyDrive · Appointments",
    title: "Two people want the same appointment",
    labels: ["10 AM", "10:30 AM"],
    states: [
      {
        a: "Open",
        b: "Open",
        body: "A dealer and a customer have the same time slot open. The customer books first.",
        actions: [["Book 10 AM", 1]],
      },
      {
        a: "Booked",
        b: "Open",
        body: "The dealer’s screen still shows 10 AM as free. Try saving it again.",
        actions: [["Book 10 AM again", 2]],
      },
      {
        a: "Unavailable",
        b: "Open",
        body: "No duplicate booking was created. The next time is available.",
        warn: true,
        actions: [["Book 10:30 AM", 3]],
      },
      {
        a: "Booked",
        b: "Booked",
        body: "Two people, two separate appointments.",
        actions: [],
      },
    ],
  },
  quote: {
    topic: "EasyDrive · Finance quotes",
    title: "Same total, different payments",
    labels: ["Schedule", "Per payment"],
    states: [
      {
        a: "Monthly",
        b: "$650",
        body: "For this simple example, split $7,800 over a year with no interest or fees. How does paying every two weeks change the amount?",
        actions: [["Every two weeks", 1]],
      },
      {
        a: "Biweekly",
        b: "$300",
        body: "There are 26 payments of $300. Halving the monthly amount would give $325 and collect $650 too much over a year.",
        actions: [["Compare monthly", 0]],
      },
    ],
  },

  dailymacros: {
    topic: "DailyMacros · Nutrition",
    title: "What changes with a second scoop?",
    labels: ["Powder", "Total weight"],
    states: [
      {
        a: "1 scoop",
        b: "230 g",
        body: "This sample uses a 30 g scoop and 200 ml of liquid with a density of 1 g/ml. Change one ingredient at a time.",
        actions: [
          ["Add a scoop", 1],
          ["Add 50 ml", 2],
        ],
      },
      {
        a: "2 scoops",
        b: "260 g",
        body: "60 g of powder plus 200 g of liquid. The per-ingredient nutrition calculations use the converted weights.",
        actions: [["Add 50 ml", 3]],
      },
      {
        a: "1 scoop",
        b: "280 g",
        body: "The extra 50 ml contributes 50 g with this liquid. The scoop size is unchanged.",
        actions: [["Add a scoop", 3]],
      },
      {
        a: "2 scoops",
        b: "310 g",
        body: "60 g of powder plus 250 g of liquid. Both changes are included in the breakdown.",
        actions: [],
      },
    ],
  },
  "godavao-rideshare": {
    topic: "GoDavao · Rides",
    title: "Compare the same trip after dark",
    labels: ["Shared trip", "Sample fare"],
    states: [
      {
        a: "A → B · 5 km",
        b: "Day · ₱60",
        body: "The same route can cost a different amount at night. These sample fares show how the timing rule works.",
        actions: [["Switch to night", 1]],
      },
      {
        a: "A → B · 5 km",
        b: "Night · ₱66",
        body: "In this illustration a 10% surcharge adds ₱6. Distance stays fixed. These are sample values for the thesis demonstration.",
        actions: [["Switch to day", 0]],
      },
    ],
  },
  "developer-outreach-skills": {
    topic: "Outreach · Review",
    title: "Is the contact ready for review?",
    labels: ["Evidence", "Decision"],
    states: [
      {
        a: "Two sources",
        b: "Review",
        body: "Two sample records list the same contact route. A person still needs to check the hiring instructions.",
        actions: [
          ["Remove one source", 1],
          ["Add a prior bounce", 2],
        ],
      },
      {
        a: "One source",
        b: "Hold",
        body: "Wait for independent confirmation before drafting a message.",
        warn: true,
        actions: [["Add a prior bounce", 2]],
      },
      {
        a: "Previous bounce",
        b: "Block",
        body: "The address has already bounced. Keep it out of the follow-up list. Nothing was sent.",
        warn: true,
        actions: [],
      },
    ],
  },
  "ai-tweet-generator": {
    topic: "AI writing · Drafts",
    title: "Replace an in-progress draft",
    labels: ["First draft", "Second draft"],
    states: [
      {
        a: "Streaming",
        b: "Idle",
        body: "A draft is streaming when the writer changes the brief. What happens to the first response?",
        actions: [["Start again", 1]],
      },
      {
        a: "Cancelled",
        b: "Streaming",
        body: "The old request is cancelled. The second generation owns the preview.",
        actions: [["Finish draft", 2]],
      },
      {
        a: "Cancelled",
        b: "Ready",
        body: "Only the second response remains in the preview. No AI service or social account was contacted.",
        actions: [],
      },
    ],
  },
  pokebuddy: {
    topic: "Pokebuddy · Fallbacks",
    title: "What if the language model is offline?",
    labels: ["Question", "Retrieved record"],
    states: [
      {
        a: "Creature type?",
        b: "Record 01",
        body: "A sample record says the creature is a water type. Compare an answer using a model with a direct extract from the same record.",
        actions: [
          ["Use model", 1],
          ["Model offline", 2],
        ],
      },
      {
        a: "Water",
        b: "Source 01",
        body: "The answer summarizes the matching entry and cites record 01. This is a sample response.",
        actions: [["Model offline", 2]],
      },
      {
        a: "Type · Water",
        b: "Source 01",
        body: "The extractive fallback returns the type field and its source without calling a model.",
        actions: [["Use model", 1]],
      },
    ],
  },
  "ai-onboarding": {
    topic: "AI onboarding · Goals",
    title: "Review a suggested goal",
    labels: ["Audience", "Profile"],
    states: [
      {
        a: "Beginners",
        b: "Draft",
        body: "An assistant suggests “Teach photography to beginners.” The member actually wants to coach working photographers.",
        actions: [["Edit audience", 1]],
      },
      {
        a: "Professionals",
        b: "Draft",
        body: "The revised goal reads “Coach working photographers.” The member can review it before approval.",
        actions: [["Approve goal", 2]],
      },
      {
        a: "Professionals",
        b: "Approved",
        body: "The member’s edited goal becomes the profile text. The first suggestion stays out of the approved version.",
        actions: [],
      },
    ],
  },
  "ai-evaluation": {
    topic: "AI evaluation · Narration",
    title: "Which words are spoken?",
    labels: ["All words", "Narration"],
    states: [
      {
        a: "9 words",
        b: "Unchecked",
        body: "[Show the new product] “Here is how it works.” Count only what the presenter reads aloud.",
        actions: [["Count narration", 1]],
      },
      {
        a: "9 words",
        b: "5 words",
        body: "Four words are production directions. The five spoken words still need a human review for accuracy and pacing.",
        actions: [],
      },
    ],
  },
  "company-watch": {
    topic: "Company Watch · Refresh",
    title: "Which version should you keep?",
    labels: ["Earlier update", "New update"],
    states: [
      {
        a: "Solo booking",
        b: "Groups allowed",
        body: "Northline changes one booking announcement in place. Save the revision, then simulate an interrupted refresh.",
        actions: [["Save revision", 1]],
      },
      {
        a: "Preserved",
        b: "Saved",
        body: "Both versions are available. Interrupt the next refresh to see what happens to saved decisions.",
        actions: [["Interrupt refresh", 2]],
      },
      {
        a: "Preserved",
        b: "Still saved",
        body: "The failed read leaves the last complete version intact. In the linked demo, select Feed inbox, then Run check.",
        actions: [],
      },
    ],
  },

  "synergize-business-group": {
    title: "Two purchases. Enough credit for one.",
    labels: ["Available credit", "Transactions"],
    topic: "Synergize · Credit ledger",
    cta: "Discuss a marketplace",
    states: [
      {
        a: "100 credits",
        b: "0 posted",
        body: "A printer and a courier each accepted an 80-credit order from the same buyer. Try completing both at once.",
        actions: [["Complete both", 1]],
      },
      {
        a: "20 credits",
        b: "1 posted",
        body: "The printer’s 80-credit order posted first. The courier’s request stays accepted. The database rechecks the credit line before posting each purchase.",
        actions: [
          ["Inspect receipt", 2],
          ["Retry first order", 3],
        ],
      },
      {
        a: "20 credits",
        b: "1 posted",
        body: "Receipt 001 · Buyer −80 · Printer +80. A separate fee entry records 20. This operation leaves the seller’s full credit intact.",
        actions: [["Retry first order", 3]],
      },
      {
        a: "20 credits",
        b: "1 posted",
        body: "Already completed. The request is closed, so a second completion is rejected. No second debit was posted.",
        actions: [["Inspect receipt", 2]],
        warn: true,
      },
    ],
  },
  stadiops: {
    title: "Same ID. Different people.",
    labels: ["Account holder", "Dependent"],
    topic: "Stadiops · Booking issue",
    cta: "Discuss a booking issue",
    states: [
      {
        a: "Sam · 42",
        b: "Alex · 42",
        body: "Both records use the number 42. Who should play on Court 3 at 10 AM?",
        actions: [
          ["Book Sam", 1],
          ["Book Alex", 2],
        ],
      },
      {
        a: "Sam · Booked",
        b: "Alex · 42",
        body: "Sam has Court 3. An owner booking sends no dependent ID. The number 42 by itself cannot tell us which participant was selected.",
        actions: [["Try Alex", 2]],
      },
      {
        a: "Sam · 42",
        b: "Alex · Booked",
        body: "Alex has Court 3. The booking stores 42 as a dependent ID. Try editing the booking after Alex leaves the account.",
        actions: [
          ["Unlink Alex", 3],
          ["Try Sam", 1],
        ],
      },
      {
        a: "Sam · Selected",
        b: "Removed",
        body: "Alex is no longer linked. The form falls back to the owner and waits for confirmation before saving.",
        actions: [["Confirm Sam", 4]],
        warn: true,
      },
      {
        a: "Sam · Booked",
        b: "Removed",
        body: "Court 3 is now booked for Sam. The saved booking no longer refers to a dependent.",
        actions: [],
      },
    ],
  },
  "leadflow-onboardnow": {
    title: "From application to move-in",
    labels: ["Agent view", "Tenant view"],
    topic: "LeadFlow · Failed handoff",
    cta: "Discuss a workflow",
    more: [
      ["Leasing dashboard", "leadflow-ai"],
      ["Client portal", "onboardnow"],
    ],
    states: [
      {
        a: "In review",
        b: "No portal",
        body: "A rental application is approved. Mark it Won to start move-in without entering the tenant details again.",
        actions: [["Mark as Won", 1]],
      },
      {
        a: "Won · 0 of 3",
        b: "Invite queued",
        body: "One project is ready. The agent sees the invite status and task count. Only the tenant gets the private link.",
        actions: [
          ["View as tenant", 2],
          ["Retry handoff", 4],
        ],
      },
      {
        a: "Won · 0 of 3",
        b: "Checklist",
        body: "Confirm move-in date, provide ID and arrange key collection. Tick the first item to share progress with the agent.",
        actions: [["Confirm move-in date", 3]],
      },
      {
        a: "Won · 1 of 3",
        b: "2 tasks left",
        body: "The agent sees one completed task. The next reminder covers only ID and key collection.",
        actions: [["Retry handoff", 5]],
      },
      {
        a: "Won · 0 of 3",
        b: "1 portal",
        body: "The same application reference returns the existing project. No duplicate invitation is queued.",
        actions: [["View as tenant", 2]],
      },
      {
        a: "Won · 1 of 3",
        b: "1 portal",
        body: "Original project recovered with progress intact. No second invitation was created.",
        actions: [],
      },
    ],
  },
  "medellin-rewards": {
    topic: "Rewards · Gift cards",
    title: "One gift card, two stores",
    labels: ["Store A balance", "Receipts"],
    more: [
      ["Member experience", "rewardme"],
      ["Platform design", "medellin-rewards#case-study"],
    ],
    states: [
      {
        a: "50 credits",
        b: "0 issued",
        body: "A member spends 20 credits at Store A. See what happens if the scanner submits the same receipt twice.",
        actions: [
          ["Redeem 20", 1],
          ["Use at Store B", 3],
        ],
      },
      {
        a: "30 credits",
        b: "1 issued",
        body: "The sale and remaining balance are recorded together. Try submitting the identical receipt again.",
        actions: [
          ["Replay receipt", 2],
          ["Use at Store B", 4],
          ["Spend remaining 30", 5],
        ],
      },
      {
        a: "30 credits",
        b: "1 issued",
        body: "The original receipt is returned. No second charge. Each sale belongs to one member, program and business.",
        actions: [
          ["Use at Store B", 4],
          ["Spend remaining 30", 5],
        ],
      },
      ...[50, 30].map((n, i): Screen => ({
        a: n + " credits",
        b: i + " issued",
        body: "Blocked. This card belongs to Store A. Store B cannot draw from its balance.",
        actions: [["Back to Store A", i]],
        warn: true,
      })),
      {
        a: "0 credits",
        b: "2 issued",
        body: "The second valid sale used the rest of the card. Both receipts are preserved.",
        actions: [],
      },
    ],
  },
  report: {
    topic: "Operations · Shopify reporting",
    title: "Can you trust a falling count?",
    labels: ["Published total", "Incoming records"],
    states: [
      {
        a: "1,000",
        b: "Waiting",
        body: "A subscriber report is about to refresh. Interrupt the import after its first page.",
        actions: [["Interrupt sync", 1]],
      },
      {
        a: "1,000",
        b: "300 · partial",
        body: "The last complete total stays visible. The missing pages are not evidence of 700 cancellations.",
        actions: [["Receive new signup", 2]],
        warn: true,
      },
      {
        a: "1,001",
        b: "1 new event",
        body: "A newer event confirms one signup. The interrupted import cannot overwrite it.",
        actions: [["Replay event", 3]],
      },
      {
        a: "1,001",
        b: "Duplicate",
        body: "The repeated event adds nobody. Finish the sync with an older snapshot of 1,000 subscribers.",
        actions: [["Finish sync", 4]],
      },
      {
        a: "1,001",
        b: "Complete",
        body: "The newer signup survives the older snapshot. The report is current and the total includes the signup once.",
        actions: [],
      },
    ],
  },
  "easydrive-ecosystem": {
    title: "Did the car sell or did the import stop?",
    labels: ["On file", "Feed status"],
    topic: "EasyDrive · Inventory sync",
    states: [
      {
        a: "12 vehicles",
        b: "Waiting",
        body: "A dealer has 12 vehicles. Only 8 appear in the next feed. Check whether the import finished before updating the other four.",
        actions: [
          ["Partial feed", 1],
          ["Complete feed", 2],
        ],
      },
      {
        a: "12 vehicles",
        b: "8 · partial",
        body: "Keep the four missing listings active. A partial import cannot tell us whether they sold.",
        actions: [["Complete feed", 2]],
        warn: true,
      },
      {
        a: "8 active",
        b: "8 · complete",
        body: "Only the four previously synced, now absent listings are marked sold. Manual listings are outside this comparison.",
        actions: [["Try partial instead", 1]],
      },
    ],
  },
  pvdocs: {
    topic: "pvDOCS · Form recovery",
    title: "Did the form go through?",
    labels: ["Portal response", "Next step"],
    states: [
      {
        a: "Interrupted",
        b: "Check status",
        body: "The connection stopped after submission. Choose the evidence returned by the portal before taking another action.",
        actions: [
          ["Unclear match", 1],
          ["Record found", 2],
          ["No match", 3],
        ],
      },
      {
        a: "Ambiguous",
        b: "Human review",
        body: "A similar record exists. Pause the run and keep the evidence for review instead of sending another submission.",
        warn: true,
        actions: [["Check again", 0]],
      },
      {
        a: "Found",
        b: "Reconcile",
        body: "Keep the matched record for an operator to confirm. Another submission risks a duplicate.",
        actions: [["Check again", 0]],
      },
      {
        a: "No match",
        b: "Verify again",
        body: "One negative result is insufficient. Check a second time with the same form and current evidence.",
        actions: [["Repeat lookup", 4]],
      },
      {
        a: "Two checks",
        b: "Review closure",
        body: "The operator can now review closure of this paused run. That decision does not automatically resubmit the form.",
        actions: [],
      },
    ],
  },
  mobile: {
    topic: "Rewards · Mobile checkout",
    title: "Should an expired reward be restored?",
    labels: ["Reward", "Restored"],
    states: [
      {
        a: "Expired",
        b: "0 points",
        body: "An order confirmation may arrive late. Pick a checkout result to decide whether to restore the 100 points.",
        actions: [
          ["Order arrived", 1],
          ["Confirmed unused", 2],
          ["Provider offline", 3],
        ],
      },
      {
        a: "Used",
        b: "0 points",
        body: "The order used the reward. Leave the original deduction in place.",
        actions: [["Compare outcomes", 0]],
      },
      {
        a: "Reversed",
        b: "100 points",
        body: "The unused reward is confirmed expired. A reversal tied to the original debit restores exactly 100 points.",
        actions: [["Retry reversal", 4]],
      },
      {
        a: "Unconfirmed",
        b: "0 points",
        body: "Hold for confirmation. A provider outage cannot prove a reward went unused.",
        warn: true,
        actions: [["Check again", 0]],
      },
      {
        a: "Reversed",
        b: "100 points",
        body: "The original reversal is already recorded. The second attempt restores no extra points.",
        actions: [],
      },
    ],
  },
  "ai-call-review": {
    topic: "Call review · AI scoring",
    title: "Who asked the question?",
    labels: ["Speaker", "AI assessment"],
    states: [
      {
        a: "Agent",
        b: "Question asked",
        body: "The transcript credits the agent for asking. The reviewer notices it was the customer.",
        actions: [["Correct speaker", 1]],
      },
      {
        a: "Customer",
        b: "Outdated",
        body: "The original assessment relied on the wrong speaker. It is held for review while the corrected transcript is checked.",
        warn: true,
        actions: [["Review new transcript", 2]],
      },
      {
        a: "Customer",
        b: "Awaiting analysis",
        body: "The old assessment stays out of the score. A new analysis must use the corrected version.",
        actions: [["Reassess question", 3]],
      },
      {
        a: "Customer",
        b: "No agent credit",
        body: "The question belongs to the customer. The reviewer’s correction stays in place, and the original transcript is preserved.",
        actions: [["Try AI suggestion", 4]],
      },
      {
        a: "Customer",
        b: "Review kept",
        body: "An AI suggestion cannot overwrite a human correction.",
        actions: [],
      },
    ],
  },
  onboardnow: {
    topic: "OnboardNow · Reminders",
    title: "A reminder that changes before it goes out",
    labels: ["Client checklist", "Reminder"],
    states: [
      {
        a: "0 of 2",
        b: "2 items",
        body: "The client still owes a logo and access to the store. The logo arrives just before the scheduled reminder.",
        actions: [["Receive logo", 1]],
      },
      {
        a: "1 of 2",
        b: "Access only",
        body: "Rechecking the latest checklist removes the logo request. Only store access remains.",
        actions: [],
      },
    ],
  },
  "innerfire-co": {
    topic: "Innerfire · Subscriptions",
    title: "From product page to cart",
    labels: ["Product", "Cart"],
    states: [
      {
        a: "Cacao",
        b: "Empty",
        body: "Choose how often to receive the product. The cart needs the same choice.",
        actions: [
          ["One purchase", 1],
          ["Every month", 2],
        ],
      },
      {
        a: "Cacao",
        b: "One time",
        body: "There is no recurring plan on this item.",
        actions: [["Compare subscription", 2]],
      },
      {
        a: "Cacao",
        b: "Monthly",
        body: "The selling plan travels with the item so the shopper can see the frequency in the cart.",
        actions: [["Compare one time", 1]],
      },
    ],
  },
};
const groups: Record<string, string[][]> = {
  "internal-operations": [
    ["internal-operations", "Timesheets"],
    ["kpi", "KPI edits"],
    ["report", "Shopify signups"],
  ],
  "easydrive-ecosystem": [
    ["easydrive-ecosystem", "Inventory"],
    ["slot", "Appointments"],
    ["quote", "Finance quotes"],
  ],
};
export function DemoTen({
  slug,
  home = false,
  initialWorkflow,
}: {
  slug: string;
  home?: boolean;
  initialWorkflow?: string;
}) {
  const tabs = !home && groups[slug];
  const [active, select] = useState(
    () => (tabs && tabs.find(([id]) => id === initialWorkflow)?.[0]) || slug,
  );
  if (!tabs) return <Scenario key={slug} slug={slug} home={home} />;
  return (
    <div id="experiment" className="auditScenarios" tabIndex={-1}>
      <div className="examples10" role="group" aria-label="Choose a workflow">
        {tabs.map(([key, label]) => (
          <button
            key={key}
            onClick={() => select(key)}
            aria-pressed={active === key}
          >
            {label}
          </button>
        ))}
      </div>
      <Scenario key={active} slug={active} home={false} nested />
    </div>
  );
}
function Scenario({
  slug,
  home,
  nested,
}: {
  slug: string;
  home: boolean;
  nested?: boolean;
}) {
  const [step, go] = useState(0);
  const key = slug === "rewardme" ? "medellin-rewards" : slug;
  const data = demo[key];
  if (!data) return null;
  const s = data.states[step];
  const Preview = s.warn ? Info : CheckCircle2;
  const Heading = home ? "h3" : "h2";
  return (
    <section
      className="sim10"
      id={home ? "sample" : nested ? undefined : "experiment"}
      tabIndex={-1}
    >
      <div>
        <small>
          {["report", "mobile"].includes(key)
            ? "Concept demo · Sample data"
            : "Browser simulation · Sample data"}
        </small>
        <Heading>{data.title}</Heading>
        {key === "internal-operations" && (
          <div className="record10">
            <div>
              <b>
                <i>MR</i> Mia Reyes
              </b>
              <span>June 8 – 12</span>
            </div>
            <div className="week10">
              {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, i) => (
                <div
                  key={day}
                  className={i === 4 && step > 0 && step < 5 ? "revised" : ""}
                >
                  <span>{day}</span>
                  <b>
                    {i === 4 ? (step > 0 && step < 5 ? 8 : 6) : i === 2 ? 6 : 8}
                    h
                  </b>
                </div>
              ))}
            </div>
          </div>
        )}
        {key === "ai-call-review" && (
          <div className="record10">
            <div>
              <b>Call 04</b>
              <span>00:18 – 00:21</span>
            </div>
            <div className="wave10" aria-hidden>
              {Array.from({ length: 55 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    height:
                      5 +
                      Math.abs(Math.sin(0.31 * i) * Math.cos(0.87 * i)) * 38,
                  }}
                />
              ))}
            </div>
            <strong>“What’s the next step?”</strong>
          </div>
        )}
        <div className="readings">
          {data.labels.map((x, i) => (
            <div key={x}>
              <span>{x}</span>
              <strong>{i ? s.b : s.a}</strong>
            </div>
          ))}
        </div>
      </div>
      <div>
        <p role="status" className={s.warn ? "warn10" : ""}>
          {step > 0 && <Preview size={20} />}
          {s.body}
        </p>
        <div className="simActions">
          {s.actions.map(([x, i]) => (
            <button key={x} onClick={() => go(i)}>
              {x}
            </button>
          ))}
          <button onClick={() => go(0)} className="reset10" disabled={!step}>
            <RotateCcw size={15} />
            Reset
          </button>
        </div>
        <div className="simLinks">
          {home && key === "report" && (
            <Link to="/projects/internal-operations#case-study">
              Reporting case study <ArrowRight />
            </Link>
          )}
          {home && !["report", "mobile", "medellin-rewards"].includes(key) && (
            <Link to={"/projects/" + key + "#case-study"}>
              Case study <ArrowRight />
            </Link>
          )}
          {data.more?.map(([name, path]) => (
            <Link key={name} to={"/projects/" + path}>
              {name}
              <ArrowRight />
            </Link>
          ))}
          <ContactDialog topic={data.topic}>
            <button>
              {data.cta || "Discuss a similar issue"} <ArrowRight />
            </button>
          </ContactDialog>
        </div>
      </div>
    </section>
  );
}
