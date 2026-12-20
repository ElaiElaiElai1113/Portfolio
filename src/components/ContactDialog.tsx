import { useRef, useState, type ReactElement } from "react";
import { Link } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, ArrowRight, Mail, Copy } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/site";
import { PortfolioDialog } from "./PortfolioDialog";

const messages = {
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

type Topic = keyof typeof messages;

function ContactOptions({ initial }: { initial: Topic }) {
  const [topic, setTopic] = useState(initial);
  const [feedback, setFeedback] = useState("");
  const address = useRef<HTMLSpanElement>(null);
  const [prompt, body] = messages[topic];
  const draft =
    "mailto:" +
    CONTACT_EMAIL +
    "?subject=" +
    encodeURIComponent("Portfolio inquiry — " + topic) +
    "&body=" +
    encodeURIComponent("Hi Elijah,\n\n" + body);
  async function copy() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setFeedback("Email address copied.");
    } catch {
      const selection = window.getSelection();
      if (address.current && selection)
        selection.selectAllChildren(address.current);
      setFeedback("Copy the email address above to use it in your mail app.");
    }
  }
  return (
    <>
      <div className="label">Remote roles &amp; freelance work</div>
      <Dialog.Title>Let’s talk</Dialog.Title>
      <p>{prompt}</p>
      <label className="topic">
        What would you like to discuss?
        <select
          id="topic"
          value={topic}
          onChange={(e) => {
            setTopic(e.target.value as Topic);
            setFeedback("");
          }}
        >
          {Object.keys(messages).map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <a id="draft" className="btn blue" href={draft}>
        <Mail aria-hidden="true" />
        Open email draft
        <ArrowUpRight aria-hidden="true" />
      </a>
      <div className="copybox">
        <span ref={address}>{CONTACT_EMAIL}</span>
        <button id="copy" aria-label="Copy email address" onClick={copy}>
          <Copy aria-hidden="true" />
        </button>
      </div>
      <div role="status" className="hint">
        {feedback || "Your mail app opens a draft for you to review."}
      </div>
      <Link to="/contact" className="text">
        Use the contact form <ArrowRight aria-hidden="true" />
      </Link>
    </>
  );
}

export function ContactDialog({
  topic = "General inquiry",
  children,
}: {
  topic?: Topic;
  children: ReactElement;
}) {
  return (
    <PortfolioDialog type="talk" trigger={children}>
      <ContactOptions initial={topic} />
    </PortfolioDialog>
  );
}
