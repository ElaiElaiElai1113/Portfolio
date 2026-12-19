import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "react-router-dom";
import { useEffect, useRef, useLayoutEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeftRight,
  RotateCcw,
  ShieldCheck,
  Mail,
  X,
} from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/site";
import projects from "@/data/projects.json";

export type Study = "demo" | "inventory" | "drafts";
const easyDrive = projects.find(
  (project) =>
    project.slug === "easydrive-ecosystem" && project.status === "published",
)!;

const steps = {
  ready: [
    "Two listings to compare",
    "Check the stock numbers and source paths.",
  ],
  stock: ["Stock numbers match", "Both vehicles have stock number A-1042."],
  path: ["Source paths differ", "Each vehicle has its own listing URL."],
  done: ["Keep both listings", "Same stock number, different source paths."],
};

// An illustrative walkthrough of one fixed regression case. No dealer data is used.
function InventoryExample({ onRead }: { onRead: () => void }) {
  const [step, setStep] = useState<keyof typeof steps>("ready");
  const busy = step === "stock" || step === "path";
  const done = step === "done";
  useEffect(() => {
    if (!busy) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      setStep("done");
      return;
    }
    const finish = () => setStep("done");
    const timer = window.setTimeout(
      () => setStep(step === "stock" ? "path" : "done"),
      step === "stock" ? 750 : 850,
    );
    media.addEventListener("change", finish);
    return () => {
      window.clearTimeout(timer);
      media.removeEventListener("change", finish);
    };
  }, [busy, step]);
  const StatusIcon = done ? ShieldCheck : ArrowLeftRight;
  const RunIcon = done ? RotateCcw : ArrowRight;
  return (
    <div id="demo" data-step={step}>
      <div className="tag">EasyDrive Canada &nbsp; / &nbsp; Sample data</div>
      <Dialog.Title>Should these listings merge?</Dialog.Title>
      <p>
        Matching on stock number alone could overwrite the wrong vehicle. Try
        the check below.
      </p>
      <div className="vehicles">
        <div className="vehicle">
          <svg className="car" aria-hidden="true" viewBox="0 0 168 58">
            <ellipse
              cx="84"
              cy="51"
              rx="77"
              ry="3"
              fill="currentColor"
              opacity=".12"
              stroke="none"
            />
            <path
              fill="currentColor"
              fillOpacity=".09"
              d="M6 42 8 22l18-2Q53 5 75 6h14q14 1 35 15l25 4q13 3 13 15l-3 4H7Z"
            />
            <path d="M40 21Q58 9 76 10h12q12 0 29 11ZM81 11v10M48 22l-2 9" />
            <path d="M57 39h56M91 23v16m6-11h7m-34 0h6M8 28l9 2 3 4H9m149-6-13 3-4 4h20" />
            <g fill="var(--panel)" strokeWidth="3.5">
              <circle cx="37" cy="42" r="9" />
              <circle cx="131" cy="42" r="9" />
            </g>
            <g fill="currentColor">
              <circle cx="37" cy="42" r="2" />
              <circle cx="131" cy="42" r="2" />
            </g>
          </svg>
          <h3>Honda Civic</h3>
          <dl>
            <dt>Stock number</dt>
            <dd className="stock">A-1042</dd>
            <dt>Source path</dt>
            <dd className="path">/cars/248</dd>
          </dl>
        </div>
        <div className="vehicle">
          <svg className="car" aria-hidden="true" viewBox="0 0 168 58">
            <ellipse
              cx="84"
              cy="51"
              rx="77"
              ry="3"
              fill="currentColor"
              opacity=".12"
              stroke="none"
            />
            <path
              fill="currentColor"
              fillOpacity=".09"
              d="M5 39 9 20h23L55 8q5-3 29-3 14 0 22 5l18 12 27 4q10 2 12 16l-9 2H7Z"
            />
            <path d="M44 20 60 10q22-4 38 0l18 11ZM85 9v11M53 20l-3 13" />
            <path d="M57 39h56M91 23v16m6-11h7m-34 0h6M8 28l9 2 3 4H9m149-6-13 3-4 4h20" />
            <g fill="var(--panel)" strokeWidth="3.5">
              <circle cx="37" cy="42" r="9" />
              <circle cx="131" cy="42" r="9" />
            </g>
            <g fill="currentColor">
              <circle cx="37" cy="42" r="2" />
              <circle cx="131" cy="42" r="2" />
            </g>
          </svg>
          <h3>Toyota Corolla</h3>
          <dl>
            <dt>Stock number</dt>
            <dd className="stock">A-1042</dd>
            <dt>Source path</dt>
            <dd className="path">/cars/591</dd>
          </dl>
        </div>
      </div>

      <div className="feedback" role="status" aria-atomic="true">
        <StatusIcon aria-hidden="true" />
        <div>
          <strong>{steps[step][0]}</strong>
          <p>{steps[step][1]}</p>
        </div>
      </div>
      <div className="demo-actions">
        <button
          className="button primary"
          id="run"
          aria-disabled={busy}
          onClick={() => {
            if (!busy)
              setStep(
                window.matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "done"
                  : "stock",
              );
          }}
        >
          {busy ? "Checking…" : done ? "Run again" : "Check listings"}{" "}
          <RunIcon aria-hidden="true" />
        </button>
        <button className="plain" id="read-more" onClick={onRead}>
          Case study <ArrowRight aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function WorkDialog({
  study,
  onChange,
  restoreFocus,
}: {
  study: Study | null;
  onChange: (study: Study | null) => void;
  restoreFocus: () => void;
}) {
  const panel = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (study === "inventory" && panel.current) {
      panel.current.scrollTop = 0;
      panel.current.querySelector("button")?.focus({ preventScroll: true });
    }
  }, [study]);
  return (
    <Dialog.Root
      open={study !== null}
      onOpenChange={(open) => {
        if (!open) onChange(null);
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="portfolio study-overlay">
          <Dialog.Content
            ref={panel}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              restoreFocus();
            }}
            className="study"
            data-study={study}
            aria-describedby={undefined}
            onOpenAutoFocus={(event) => {
              if (study === "demo") {
                event.preventDefault();
                document.getElementById("run")?.focus({ preventScroll: true });
              }
            }}
          >
            <Dialog.Close className="close" aria-label="Close">
              <X aria-hidden="true" />
            </Dialog.Close>
            {study === "demo" ? (
              <InventoryExample onRead={() => onChange("inventory")} />
            ) : study === "inventory" ? (
              <>
                <div className="tag">
                  EasyDrive Canada &nbsp; / &nbsp; Client work
                </div>
                <Dialog.Title>Two listings, one stock number</Dialog.Title>
                <p>
                  If two vehicles share a stock number, an inventory update
                  could overwrite the wrong listing.
                </p>
                <h3>My contribution</h3>
                <p>
                  I added checks for duplicates and missing data during
                  inventory sync. I also tested appointment management in the
                  browser with Playwright.
                </p>
                <h3>How I checked the fix</h3>
                <p>
                  I used two listings with the same stock number and different
                  source URLs. The regression test verifies that the stock
                  number alone cannot trigger a match.
                </p>
                <Link
                  className="text-action"
                  to="/projects/easydrive-ecosystem"
                >
                  Full project <ArrowRight aria-hidden="true" />
                </Link>
                <a className="text-action" href={easyDrive.live_url}>
                  Visit EasyDrive <ArrowUpRight aria-hidden="true" />
                </a>
                <a className="button contact" href={"mailto:" + CONTACT_EMAIL}>
                  Discuss a project <ArrowRight aria-hidden="true" />
                </a>
              </>
            ) : (
              <>
                <div className="tag">
                  Setterlun University &nbsp; / &nbsp; Team project
                </div>
                <Dialog.Title>Did the draft survive?</Dialog.Title>
                <p>
                  When a connection drops during a save, the database may
                  already have accepted the write. Trying again can create
                  conflicting edits.
                </p>
                <h3>My contribution</h3>
                <p>
                  I helped the team recover interrupted edits and tested saves
                  that overlap, missing confirmations and account changes during
                  a save.
                </p>
                <h3>What we verified</h3>
                <p>
                  Six local PostgreSQL checks passed. The team merged the change
                  into development.
                </p>
                <Link className="text-action" to="/projects/draft-recovery">
                  Full project <ArrowRight aria-hidden="true" />
                </Link>
                <a
                  className="text-action"
                  href="/elijah-de-los-santos-resume.pdf"
                  target="_blank"
                  rel="noopener"
                >
                  View résumé <ArrowUpRight aria-hidden="true" />
                </a>
                <a className="button contact" href={"mailto:" + CONTACT_EMAIL}>
                  Email me <Mail aria-hidden="true" />
                </a>
              </>
            )}
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
