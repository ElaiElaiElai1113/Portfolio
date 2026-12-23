import { useEffect, useState, useRef } from "react";
import { track } from "@/lib/measurement";
import type { ContactDraft } from "@/lib/site";

export function DirectSend({ data, onReply }: { data: ContactDraft; onReply?: (email: string) => void }) {
  const [mode, enable] = useState<"preview" | "direct">();
  const [busy, wait] = useState(false);
  const [notice, notify] = useState<{ key: string; text: string; ok: boolean }>();
  const trap = useRef<HTMLInputElement>(null);
  const email = data.email.trim();
  const key = JSON.stringify([email, data.name, data.subject, data.message]);
  const feedback = notice?.key === key ? notice : undefined;
  useEffect(() => {
    if (typeof fetch !== "function") return;
    const control = new AbortController();
    fetch("/api/contact", { signal: control.signal })
      .then((r) => r.json())
      .then(({ mode }) => {
        if (mode === "preview" || mode === "direct") enable(mode);
      })
      .catch(() => {
        /* The mailto and clipboard paths work offline. */
      });
    return () => control.abort();
  }, []);
  if (!mode) return null;
  async function send() {
    if (busy || feedback?.ok) return;
    const warn = (text: string) => notify({ key, text, ok: false });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return warn("Enter your email so I can reply.");
    if (
      data.subject.trim().length < 3 ||
      data.subject.length > 140 ||
      data.message.trim().length < 10 ||
      data.message.length > 5000 ||
      data.name.length > 100
    )
      return warn("Use a subject of 3–140 characters, a message of 10–5,000, and a name under 101.");
    wait(true);
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, email, website: trap.current?.value }),
        signal: AbortSignal.timeout(10000),
      });
      if (r.status === 429) return warn("Too many attempts. Wait ten minutes or use your email app.");
      if (!r.ok) throw Error();
      const receipt = await r.json();
      if (!receipt.preview && !receipt.accepted) throw Error();
      if (receipt.accepted) track("inquiry");
      notify({
        key,
        ok: true,
        text: receipt.preview
          ? "Preview complete. No email was sent."
          : "Message accepted for delivery. I’ll reply within one business day.",
      });
    } catch {
      warn("Couldn’t confirm delivery. Your message is here. Retry or open your email app.");
    } finally {
      wait(false);
    }
  }
  return (
    <div className="send16">
      {onReply && (
        <label>
          Reply email
          <input
            aria-label="Reply email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={data.email}
            onChange={(e) => onReply(e.target.value)}
          />
        </label>
      )}
      <input hidden aria-hidden="true" ref={trap} name="website" tabIndex={-1} autoComplete="off" />
      <button className="btn blue" type="button" disabled={busy || feedback?.ok} onClick={send}>
        {busy ? "Checking…" : mode === "preview" ? "Test direct send" : "Send to Elijah"}
      </button>
      <p role="status">
        {feedback?.text ??
          (mode === "preview"
            ? "Local preview only. Nothing will be sent."
            : "A reply email is required for direct delivery.")}
      </p>
    </div>
  );
}
