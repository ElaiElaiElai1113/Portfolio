import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  RotateCcw,
  Layers,
  ScanLine,
  Workflow,
  Leaf,
  Wallet,
  CloudOff,
  Play,
  Check,
  ShieldCheck,
} from "lucide-react";

import { demos, labSource as lab, testURL } from "@/lib/canopy";
export function Proof() {
  return (
    <div className="proof9">
      <p>
        <strong>16 simultaneous saves.</strong> In my independent lab, two
        learners saved one note each. The other 14 requests returned the
        existing notes.
      </p>
      <div>
        <a href={testURL} target="_blank" rel="noreferrer">
          Read the test ↗
        </a>
        <a href={lab + "CASE-STUDY.md"} target="_blank" rel="noreferrer">
          Technical write-up ↗
        </a>
        <Link to="#case-study">Case study ↓</Link>
      </div>
    </div>
  );
}
const samples = [
  {
    name: "Canopy",
    title: "AI check",
    icon: ScanLine,
    mark: Leaf,
    path: "canopy",
    subtitle: "AI report check",
    action: ["Run check"],
    note: ["Does the AI report match the class register?"],
  },
  {
    name: "Synergize",
    title: "Credits",
    icon: Layers,
    mark: Wallet,
    path: "synergize-business-group",
    subtitle: "Credit adjustment",
    action: ["Add 25 credits", "Retry request", "Reuse ID for 30 credits"],
    note: [
      "An admin adds 25 credits to a member account.",
      "The reply was lost. Can we retry safely?",
      "Retry matched the original receipt. One entry, 125 credits.",
      "Conflict. Receipt A17 already records 25 credits. The changed amount was refused.",
    ],
  },
  {
    name: "LeadFlow",
    title: "CRM sync",
    icon: Workflow,
    mark: CloudOff,
    path: "leadflow-ai",
    subtitle: "Rental inquiry",
    action: ["Save inquiry", "Reconnect CRM"],
    note: [
      "The CRM is offline. Can we still keep this lead?",
      "Saved for retry. Bring the CRM back online.",
      "Delivered once. The agent can start the move-in handoff.",
    ],
  },
];
function Bars({ n, label }: { n: number; label: string }) {
  return (
    <div className="bar9">
      <div>
        {label} <strong>{n * 10}%</strong>
      </div>
      <div aria-hidden>
        {Array.from({ length: 10 }, (_, i) => (
          <i key={i} className={i < n ? "on" : ""} />
        ))}
      </div>
    </div>
  );
}
function Scenario({ index }: { index: number }) {
  const [step, change] = useState(0);
  const { name, mark: Mark, subtitle, action, note } = samples[index];
  const done = step === action.length;
  const attendance = [1, 0, 0, 1, 0, 0, 1, 0, 1, 0];
  const count = attendance.filter(Boolean).length;
  const reported = 60;
  const actual = (count / attendance.length) * 100;
  const records = new Map<string, number>();
  for (let attempt = 0; attempt < step; attempt++) {
    if (index === 1 && !records.has("A17")) records.set("A17", 25);
    if (index === 2 && attempt === 1) records.set("104", 1);
  }
  const balance = 100 + (records.get("A17") || 0);
  const result =
    index === 0 && done
      ? actual === reported
        ? "Report verified."
        : "Mismatch caught. " +
          count +
          " of " +
          attendance.length +
          " attended, so the correct rate is " +
          actual +
          "%."
      : note[step];
  return (
    <div className="sample9">
      <div className="head9">
        <span>
          <Mark aria-hidden />
        </span>
        <div>
          <b>{name}</b>
          <small>{subtitle}</small>
        </div>
        <em>{index === 0 ? "Model replay" : "Sample data"}</em>
      </div>
      <div className="data9">
        {index === 0 ? (
          <>
            <Bars label="AI report" n={reported / 10} />
            <Bars label="Class register" n={count} />
          </>
        ) : index === 1 ? (
          <>
            <div>
              Balance <strong>{balance} credits</strong>
            </div>
            <div>
              Admin ledger{" "}
              <strong>
                {records.has("A17") ? "#A17 · +25" : "No entries"}
              </strong>
            </div>
          </>
        ) : (
          <>
            <div>
              Inquiry #104 <strong>{["New", "Queued", "Synced"][step]}</strong>
            </div>
            <div>
              CRM records{" "}
              <strong>{records.size === 1 ? "1 lead" : "0 leads"}</strong>
            </div>
          </>
        )}
      </div>
      <div className="state9" data-done={done} role="status">
        {done && <ShieldCheck aria-hidden />}
        {result}
      </div>
      <button className="run9" onClick={() => change(done ? 0 : step + 1)}>
        {done ? (
          <RotateCcw aria-hidden />
        ) : step ? (
          <Check aria-hidden />
        ) : (
          <Play aria-hidden />
        )}
        {done ? "Reset example" : action[step]}
      </button>
    </div>
  );
}
function CanopyMenu() {
  const prompts = [
    "Ask a question with restricted sources",
    "Recover a lost agent response",
    "Retry a save without duplicates",
    "Reconnect a call and track usage",
    "Publish a lesson and switch learners",
  ];
  return (
    <div className="sample9 canopy-picker">
      <div className="head9">
        <span>
          <Leaf aria-hidden />
        </span>
        <div>
          <b>Canopy</b>
          <small>AI learning platform</small>
        </div>
        <em>5 demos</em>
      </div>
      <nav aria-label="Try Canopy">
        {demos.slice(0, 5).map(({ id, icon: Icon, name }, i) => (
          <Link key={id} to={"/projects/canopy#" + id}>
            <Icon aria-hidden />
            <span>
              <strong>{name}</strong>
              <small>{prompts[i]}</small>
            </span>
            <ArrowRight aria-hidden />
          </Link>
        ))}
      </nav>
    </div>
  );
}
export function Lab({
  ledger = false,
  crm = false,
}: {
  ledger?: boolean;
  crm?: boolean;
}) {
  const [index, choose] = useState(ledger ? 1 : crm ? 2 : -1);
  const sample = samples[index];
  return (
    <section
      className={"lab9" + (ledger ? " solo9" : "")}
      aria-label="Interactive project examples"
    >
      <svg
        className="waves9"
        viewBox="0 0 600 500"
        preserveAspectRatio="none"
        aria-hidden
      >
        {Array.from({ length: 43 }, (_, i) => (
          <path
            key={i}
            d={
              "M-20 " +
              (60 + i * 10) +
              " C125 " +
              (265 + i * 9) +
              " 230 " +
              (-200 + i * 21) +
              " 404 " +
              (75 + i * 10) +
              " S600 " +
              (80 + i * 7) +
              " 665 " +
              (-80 + i * 9)
            }
          />
        ))}
      </svg>
      {!ledger && (
        <div className="tabs9" role="group" aria-label="Choose an example">
          <button aria-pressed={index === -1} onClick={() => choose(-1)}>
            <Leaf aria-hidden />
            Canopy
          </button>
          {samples.map(({ name, title, icon: Icon }, i) => (
            <button
              key={name}
              aria-pressed={i === index}
              onClick={() => choose(i)}
            >
              <Icon aria-hidden />
              {title}
            </button>
          ))}
        </div>
      )}
      {index === -1 ? <CanopyMenu /> : <Scenario key={index} index={index} />}
      <div className="foot9">
        {ledger ? (
          <Link to="#reliability-and-security">
            How I handle retries <ArrowRight aria-hidden />
          </Link>
        ) : index === -1 ? (
          <>
            <Link to="/projects/canopy">
              Case study <ArrowUpRight aria-hidden />
            </Link>
            <Link to="/projects/canopy#architecture">
              Architecture <ArrowRight aria-hidden />
            </Link>
          </>
        ) : (
          <>
            <span>
              <i />
              Interactive demo
            </span>
            <Link
              to={
                "/projects/" + sample.path + (index === 0 ? "#knowledge" : "")
              }
            >
              {index === 0 ? "5 Canopy demos" : sample.name}{" "}
              <ArrowUpRight aria-hidden />
            </Link>
          </>
        )}
      </div>
    </section>
  );
}
