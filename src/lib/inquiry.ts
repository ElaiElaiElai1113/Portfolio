import { createContext, type Dispatch, type SetStateAction } from "react";

export const messages = {
  "Stadiops · Booking issue": ["Which step fails for your customers?", "I saw your Stadiops booking fix. Could we discuss a checkout issue?"],
  "LeadFlow · Failed handoff": ["Which tools should share the record?", "I saw your LeadFlow demo. Could you help us connect two tools in our workflow?"],
  "Synergize · Credit ledger": ["When does the balance become incorrect?", "I saw your Synergize example. Could we discuss the credit rules for our marketplace?"],
  "Canopy · AI project": ["What task should the AI handle and how will you check the result?", "I saw your Canopy demo. Could we discuss an AI feature for our product?"],
  "EasyDrive · Inventory sync": ["What should happen when a listing changes?", "I saw your EasyDrive example. Could we review how our inventory sync handles changes?"],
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
export type Inquiry = { topic: Topic; message: string };

// Keep the draft in this tab's React tree, out of URLs and browser storage.
export const InquiryContext = createContext<
  [Inquiry | null, Dispatch<SetStateAction<Inquiry | null>>] | null
>(null);
