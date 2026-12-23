import { DirectSend } from "./DirectSend";
import {
  useContext,
  useRef,
  useState,
  useLayoutEffect,
  type ReactElement,
  type ReactNode,
} from "react";
import { Link, useLocation } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, ArrowRight, Mail, Copy } from "lucide-react";
import { CONTACT_EMAIL, contactMessage } from "@/lib/site";
import { PortfolioDialog } from "./PortfolioDialog";

import {
  InquiryContext,
  messages,
  type Inquiry,
  type Topic,
} from "@/lib/inquiry";

export function InquiryProvider({ children }: { children: ReactNode }) {
  const draft = useState<Inquiry | null>(null);
  return (
    <InquiryContext.Provider value={draft}>{children}</InquiryContext.Provider>
  );
}

function ContactOptions({ initial }: { initial: Topic }) {
  const { pathname } = useLocation();
  const context = useContext(InquiryContext);
  const [selected, setSelected] = useState(context?.[0]?.topic ?? initial);
  const [preview, setPreview] = useState(false);
  const [feedback, setFeedback] = useState("");
  const address = useRef<HTMLSpanElement>(null);
  const letter = useRef<HTMLParagraphElement>(null);
  const editor = useRef<HTMLTextAreaElement>(null);
  const edit = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);
  useLayoutEffect(() => {
    if (restoreFocus.current) {
      (preview ? edit : editor).current?.focus();
      restoreFocus.current = false;
    }
  }, [preview]);

  if (!context) throw new Error("ContactOptions requires InquiryProvider");
  const [draft, setDraft] = context;
  const starter = (key: Topic) => messages[key][1];
  const { topic, message } = draft ?? {
    topic: selected,
    message: starter(selected),
  };
  const [prompt] = messages[topic];
  const subject = draft?.subject?.trim() || topic;
  const body = draft?.name?.trim() || draft?.email?.trim()
    ? contactMessage({ name: draft.name ?? "", email: draft.email ?? "", subject, message })
    : "Hi Elijah,\n\n" + message.trim();
  const href =
    "mailto:" +
    CONTACT_EMAIL +
    "?subject=" +
    encodeURIComponent("Portfolio inquiry — " + subject) +
    "&body=" +
    encodeURIComponent(body);
  function changeView(show: boolean) {
    restoreFocus.current = true;
    setFeedback("");
    setPreview(show);
  }
  async function copy(target: HTMLElement | null, label: string) {
    if (!target) return;
    try {
      await navigator.clipboard.writeText(target.textContent ?? "");
      setFeedback(label + " copied.");
    } catch {
      if (!target.isConnected) return;
      window.getSelection()?.selectAllChildren(target);
      setFeedback(
        "Copy the " +
          label.toLowerCase() +
          " highlighted above to use it in your mail app.",
      );
    }
  }

  return (
    <>
      <div className="label">{topic === "Video production" ? "Video projects & paid trials" : "Remote roles & freelance work"}</div>
      <Dialog.Title>Let’s talk</Dialog.Title>
      <p className="contact-tip">
        {preview
          ? "Open your email app to send this, or copy the message."
          : topic === "Existing system" || topic === "EasyDrive · Appointments"
            ? "I’ll reply within one business day. The first review is free. We’ll agree on a price before any paid diagnosis."
            : "Tell me about the project or role. You can also use your email app."}
      </p>
      {topic !== initial && initial !== "General inquiry" && (
        <button
          className="text"
          onClick={() => {
            editor.current?.setCustomValidity("");
            setSelected(initial);
            setDraft({ topic: initial, message: starter(initial) });
            if (preview) {
              changeView(false);
            } else {
              setFeedback("");
              editor.current?.focus();
            }
          }}
        >
          Replace draft with {initial}
        </button>
      )}
      {preview ? (
        <div className="message-preview">
          <div className="row">
            <strong className="min-w-0 [overflow-wrap:anywhere]">{subject}</strong>
            <button
              ref={edit}
              className="text"
              onClick={() => changeView(false)}
            >
              Edit
            </button>
          </div>
          <p ref={letter} className="letter">
            {body}
          </p>
          <a id="draft" className="btn blue" href={href}>
            <Mail aria-hidden="true" /> Open email draft <ArrowUpRight aria-hidden="true" />
          </a>
          <button className="plain copyDraft" onClick={() => copy(letter.current, "Message")}>
            <Copy aria-hidden="true" /> Copy message
          </button>
        </div>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (!message.trim()) {
              editor.current?.setCustomValidity("Write a message first.");
              editor.current?.reportValidity();
              return;
            }
            changeView(true);
          }}
        >
          <label className="topic">
            What would you like to discuss?
            <select
              id="topic"
              value={topic}
              onChange={(event) => {
                editor.current?.setCustomValidity("");
                const topic = event.target.value as Topic;
                setSelected(topic);
                setDraft({
                  ...draft,
                  subject: draft?.subject === selected ? topic : draft?.subject,
                  topic,
                  message:
                    message === starter(selected) || !message.trim()
                      ? starter(topic)
                      : message,
                });
                setFeedback("");
              }}
            >
              {Object.keys(messages)
                .filter((t) => !t.includes(" · ") || t === initial || t === topic)
                .map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <div className="message-head16">
            <label className="topic" htmlFor="note">Message</label>
            <button className="text" type="submit">Preview message <ArrowRight aria-hidden="true" /></button>
          </div>
          <p id="prompt">{prompt}</p>
          <textarea
            ref={editor}
            id="note"
            rows={4}
            required
            maxLength={1200}
            aria-describedby="prompt"
            value={message}
            onChange={(event) => {
              event.target.setCustomValidity("");
              setSelected(topic);
              setDraft({ ...draft, topic, message: event.target.value });
              setFeedback("");
            }}
          />
        </form>
      )}
      {!preview && <DirectSend onReply={email=>setDraft({...draft,topic,message,email})} data={{email:draft?.email??"", name:draft?.name??"",subject,message}}/>}
      {!preview && message.trim() && (
        <a id="draft" className="plain" href={href}>
          <Mail aria-hidden="true" /> Open email draft <ArrowUpRight aria-hidden="true" />
        </a>
      )}
      <div className="copybox">
        <span ref={address}>{CONTACT_EMAIL}</span>
        <button
          id="copy"
          aria-label="Copy email address"
          onClick={() => copy(address.current, "Email address")}
        >
          <Copy aria-hidden="true" />
        </button>
      </div>
      <div role="status" className="hint">
        {feedback || (preview && "Draft ready. Nothing has been sent.")}
      </div>
      {pathname !== "/contact" && (
        <Link
          to="/contact"
          className="text"
          onClick={() => setDraft({ ...draft, topic, message })}
        >
          Add details to email <ArrowRight aria-hidden="true" />
        </Link>
      )}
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
