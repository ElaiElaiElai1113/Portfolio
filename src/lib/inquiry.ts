import { createContext, type Dispatch, type SetStateAction } from "react";

export const messages = {
  "Operations · Internal tools": [
    "Which task should your team be able to manage?",
    "Could we discuss an internal tool for our team’s approvals and reporting?",
  ],
  "Operations · Approvals": [
    "Which edits should require a manager to review the hours again?",
    "Could we discuss how to handle edits to a timesheet after a manager starts reviewing it?",
  ],
  "Operations · KPI changes": [
    "Who can correct a reported figure?",
    "Could we discuss how to correct a KPI without duplicating the original entry?",
  ],
  "Operations · Shopify reporting": [
    "Where do signups and reports fall out of sync?",
    "Could we review how to recover missing Shopify signups without double-counting them?",
  ],
  "Yaya & Driver · Offers": [
    "What should happen when the terms of an offer change?",
    "Could we discuss how to make sure applicants accept the latest version of an offer?",
  ],
  "EasyDrive · Appointments": [
    "How do customers choose a time?",
    "Could we discuss preventing two customers from booking the same appointment?",
  ],
  "EasyDrive · Finance quotes": [
    "Which payment options need to be compared?",
    "Could we discuss showing comparable finance quotes for different payment schedules?",
  ],
  "DailyMacros · Nutrition": [
    "Which quantities should update together?",
    "Could we discuss recalculating nutrition totals when a serving changes?",
  ],
  "GoDavao · Rides": [
    "Which factors change the fare?",
    "Could we discuss showing how a ride estimate changes at different times?",
  ],
  "Outreach · Review": [
    "What should be checked before outreach?",
    "Could we discuss a review step for prospective contacts?",
  ],
  "AI writing · Drafts": [
    "How should the editor handle unfinished changes?",
    "Could we discuss protecting unfinished work when generating a new draft?",
  ],
  "Pokebuddy · Fallbacks": [
    "Which information needs to remain available?",
    "Could we discuss keeping search useful when an AI service is offline?",
  ],
  "AI onboarding · Goals": [
    "Which suggestions should users confirm?",
    "Could we discuss letting users review suggested goals before saving them?",
  ],
  "AI evaluation · Narration": [
    "How long should the recording be?",
    "Could we discuss checking the actual spoken length of a script?",
  ],
  "Company Watch · Refresh": [
    "Which updates should be kept if a refresh fails?",
    "Could we discuss keeping the last working feed when an update fails?",
  ],
  "Rewards · Gift cards": [
    "Where can customers use a balance?",
    "Could we discuss avoiding duplicate gift card charges across stores?",
  ],
  "pvDOCS · Form recovery": [
    "What happens if the confirmation is missing?",
    "Could we discuss recovering an interrupted form submission without submitting it twice?",
  ],
  "Rewards · Mobile checkout": [
    "When should a reward be restored?",
    "Could we discuss recovering unused rewards when checkout fails?",
  ],
  "Call review · AI scoring": [
    "What needs to be reviewed after a speaker is corrected?",
    "Could we discuss how to reassess a call after correcting an AI speaker label?",
  ],
  "OnboardNow · Reminders": [
    "Which completed steps should cancel a reminder?",
    "Could we discuss updating onboarding reminders as customers complete tasks?",
  ],
  "Innerfire · Subscriptions": [
    "Which options should carry into the cart?",
    "Could we discuss keeping a subscription choice consistent from product page to cart?",
  ],
  "Stadiops · Booking issue": ["Which step fails for your customers?", "Could we discuss a checkout issue?"],
  "LeadFlow · Failed handoff": ["Which tools should share the record?", "Could you help us connect two tools in our workflow?"],
  "Synergize · Credit ledger": ["When does the balance become incorrect?", "Could we discuss the credit rules for our marketplace?"],
  "Canopy · AI project": ["What task should the AI handle and how will you check the result?", "Could we discuss an AI feature for our product?"],
  "EasyDrive · Inventory sync": ["What should happen when a listing changes?", "Could we review how our inventory sync handles changes?"],
  "Video production": [
    "What’s the audience, platform, deadline and budget? Include a reference if you have one.",
    "I’d like to discuss a short-form video project or a paid editing trial.",
  ],
  "General inquiry": [
    "Tell me a little about the role or project and what you’d like to accomplish.",
    "I’d like to discuss a project. Are you available for a short call?",
  ],
  Hiring: [
    "Share the role, the team and how you work remotely.",
    "We’re hiring a developer. Would you be interested in discussing the role?",
  ],
  "Web application": [
    "What should your customers or staff be able to do? A short description is enough to start.",
    "We’re planning an application. Could we discuss the scope and timeline?",
  ],
  Automation: [
    "Tell me which tools you use and where work gets repetitive or slows down.",
    "We’d like to automate a workflow. Could we walk through it together?",
  ],
  "Existing system": [
    "Tell me what should happen, what goes wrong and which tools your team uses.",
    "We need help with an existing application. Could we arrange a technical review?",
  ],
};

export type Topic = keyof typeof messages;
export type Inquiry = {
  topic: Topic;
  message: string;
  subject?: string;
  name?: string;
  email?: string;
};

// Keep the draft in this tab's React tree, out of URLs and browser storage.
export const InquiryContext = createContext<
  [Inquiry | null, Dispatch<SetStateAction<Inquiry | null>>] | null
>(null);
