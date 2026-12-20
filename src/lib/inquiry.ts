import { createContext, type Dispatch, type SetStateAction } from "react";

export const messages = {
  "General inquiry": [
    "Tell me a little about the role or project and what you’d like to accomplish.",
    "I’d like to talk about ",
  ],
  Hiring: [
    "Share the role, the team and how you work remotely.",
    "We’re hiring for a role on our team.\nRole: \nTeam and time zone: \nJob link: ",
  ],
  "Web application": [
    "What should your customers or staff be able to do? A short description is enough to start.",
    "We’re planning an application.\nWho will use it: \nMain workflow: \nTimeline: ",
  ],
  Automation: [
    "Tell me which tools you use and where work gets repetitive or slows down.",
    "We’d like to automate a workflow.\nCurrent steps: \nTools: \nMain bottleneck: ",
  ],
  "Existing system": [
    "Tell me what should happen, what goes wrong and which tools your team uses.",
    "We need help with an existing system.\nExpected behavior: \nCurrent issue: \nTechnology: ",
  ],
};

export type Topic = keyof typeof messages;
export type Inquiry = { topic: Topic; message: string };

// Keep the draft in this tab's React tree, out of URLs and browser storage.
export const InquiryContext = createContext<
  [Inquiry | null, Dispatch<SetStateAction<Inquiry | null>>] | null
>(null);
