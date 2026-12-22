import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  AudioLines,
  BookOpen,
  Check,
  CircleDashed,
  Cpu,
  Database,
  Laptop,
  Leaf,
  Network,
  Play,
  RotateCcw,
  Timer,
} from "lucide-react";
import { demoFor, demos } from "@/lib/canopy";
import { SourceLab } from "./SourceLab";
import { LearningTrace } from "./LearningTrace";
import "./canopy.css";

type Jump = (seconds: number) => void;
function Task({
  title,
  hint,
  children,
  reset,
}: {
  title: string;
  hint: string;
  children: ReactNode;
  reset: () => void;
}) {
  return (
    <div className="cs-task">
      <div className="cs-title">
        <h3>{title}</h3>
        <button className="cs-reset" onClick={reset}>
          <RotateCcw aria-hidden size={15} /> Reset
        </button>
      </div>
      <p>{hint}</p>
      {children}
    </div>
  );
}

function Agents() {
  const [step, advance] = useState(0);
  const [goal, choose] = useState("survey");
  const options =
    goal === "survey"
      ? ["Plan a field survey", "Mark the tide line and record the date."]
      : [
          "Invite the class",
          "Invite the field group to the estuary on Friday.",
        ];
  const states = [
    "Choose a brief to send to the planning assistant.",
    "The planner attached the approved briefing. Review the handoff before starting the writer.",
    "The writer saved a draft. Simulate the connection dropping before the browser sees it.",
    "No reply. The browser still has the request ID. Look up the saved draft instead of rerunning the writer.",
    "Recovered the original draft. The writer ran once.",
  ];
  return (
    <Task
      title="Recover an interrupted agent run"
      hint="Follow a brief from planning to a saved draft, then lose the reply."
      reset={() => {
        advance(0);
        choose("survey");
      }}
    >
      <div className="cs-line" role="group" aria-label="Choose a brief">
        {[
          ["survey", "Field survey"],
          ["invite", "Class invitation"],
        ].map(([value, label]) => (
          <button
            key={value}
            disabled={step > 0}
            aria-pressed={goal === value}
            onClick={() => choose(value)}
          >
            {label}
          </button>
        ))}
      </div>
      <ol className="cs-steps">
        {["Planner", "Writer", "Browser"].map((name, i) => {
          const complete = step >= [1, 2, 4][i];
          return (
            <li key={name} data-ready={complete}>
              {complete ? <Check aria-hidden /> : <CircleDashed aria-hidden />}
              <div>
                <strong>{name}</strong>
                <small>
                  {
                    [
                      step ? options[0] : "Awaiting brief",
                      step >= 2 ? "1 draft saved" : "Waiting",
                      step === 4
                        ? "Recovered"
                        : step === 3
                          ? "Reply lost"
                          : step >= 2
                            ? "Awaiting reply"
                            : "Ready",
                    ][i]
                  }
                </small>
              </div>
            </li>
          );
        })}
      </ol>
      <div role="status" className="cs-note">
        <p>{states[step]}</p>
        {step > 0 && (
          <small>
            Request {goal === "survey" ? "S17" : "C21"} · {step >= 2 ? "1 writer run" : "0 writer runs"}
          </small>
        )}
        {step === 4 && <blockquote>{options[1]}</blockquote>}
      </div>
      {step < 4 && (
        <button className="cs-action" onClick={() => advance(step + 1)}>
          {
            ["Plan brief", "Approve handoff", "Drop reply", "Recover draft"][
              step
            ]
          }
        </button>
      )}
    </Task>
  );
}

function Voice({ jump }: { jump: Jump }) {
  const [step, advance] = useState(0);
  const [replays, repeat] = useState(0);
  const held = step > 0 && step < 4 ? 6 : 0;
  const spent = step === 4 ? 4 : 0;
  const connected = step === 1 || step === 3;
  const messages = [
    "Two callers each request all six minutes. Only one reservation can succeed.",
    "Call A holds six minutes. Call B waits. The browser is connected, but playback is blocked.",
    "The call dropped. Keep the original reservation while the browser reconnects.",
    "Playback recovered. After four minutes of simulated audio, close the session.",
    "Receipt V04 settled four minutes and released two.",
  ];
  return (
    <Task
      title="What if a connected call goes silent?"
      hint="Try a fictional six-minute balance. This simulation uses no microphone or real credits."
      reset={() => {
        advance(0);
        repeat(0);
      }}
    >
      <div className="cs-audio" data-audible={step === 3}>
        <div>
          <AudioLines aria-hidden />{" "}
          {step === 1
            ? "Playback blocked"
            : step === 3
              ? "Audio decoded"
              : step === 2
                ? "Disconnected"
                : step === 4
                  ? "Session closed"
                  : "Ready for a call"}
        </div>
        <div aria-hidden className="cs-wave">
          {Array.from({ length: 34 }, (_, i) => (
            <i
              key={i}
              style={{
                height:
                  step === 3
                    ? 7 + Math.abs(Math.sin(i * 4) * Math.cos(i * 0.21)) * 30
                    : 3,
              }}
            />
          ))}
        </div>
      </div>
      <dl className="cs-counts">
        {[
          ["Available", 6 - held - spent],
          ["Held", held],
          ["Used", spent],
        ].map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value} min</dd>
          </div>
        ))}
      </dl>
      <div className="cs-note" role="status">
        {messages[step]}
        {replays > 0 && (
          <p>Receipt replayed {replays}×. No extra minutes used.</p>
        )}
        {connected && (
          <small>
            Transport connected ·{" "}
            {step === 3 ? "Signal detected" : "No decoded signal"}
          </small>
        )}
      </div>
      <div className="cs-line">
        <button
          className="cs-action"
          onClick={() => (step === 4 ? repeat(replays + 1) : advance(step + 1))}
        >
          {
            [
              "Start competing calls",
              "Drop connection",
              "Reconnect & play",
              "End after 4 minutes",
              "Replay receipt",
            ][step]
          }
        </button>
        <button onClick={() => jump(160)}>Watch media check</button>
      </div>
    </Task>
  );
}

function Courses() {
  const [published, publish] = useState(false);
  const [member, switchTo] = useState("Reed");
  const [done, complete] = useState<string[]>([]);
  const allowed = member === "Reed";
  const lessons = ["Survey basics", "Estuary fieldwork"];
  const available = lessons.slice(0, allowed && published ? 2 : 1);
  const progress = available.filter((name) =>
    done.includes(member + name),
  ).length;
  return (
    <Task
      title="Publish a lesson and switch learners"
      hint="Publish the field lesson as an instructor, then see what each learner can open."
      reset={() => {
        publish(false);
        switchTo("Reed");
        complete([]);
      }}
    >
      <div className="cs-editor">
        <div>
          <small>Instructor · Field track</small>
          <strong>Estuary fieldwork</strong>
        </div>
        <button className="cs-action" onClick={() => publish(!published)}>
          {published ? "Unpublish" : "Publish lesson"}
        </button>
      </div>
      <div className="cs-line" role="group" aria-label="View as learner">
        {["Reed", "Fern"].map((name, i) => (
          <button
            key={name}
            aria-pressed={member === name}
            onClick={() => switchTo(name)}
          >
            {name} · {i ? "Basics" : "Field"}
          </button>
        ))}
      </div>
      <div role="status" className="cs-note">
        <strong>
          {member} · {progress} of {available.length} complete
        </strong>
        <progress
          value={progress}
          max={available.length}
          aria-label="Course progress"
        />
        {!published
          ? "Only the introductory lesson is published."
          : allowed
            ? "Field learners can open both lessons."
            : "The field lesson is restricted to the Field track."}
      </div>
      {available.map((name) => (
        <div className="cs-lesson" key={name}>
          <BookOpen aria-hidden />
          <strong>{name}</strong>
          <button
            disabled={done.includes(member + name)}
            onClick={() => complete((old) => [...old, member + name])}
          >
            {done.includes(member + name) ? "Completed" : "Complete"}
          </button>
        </div>
      ))}
    </Task>
  );
}
const nodes = [
  {
    title: "Frontend",
    icon: Laptop,
    info: "The learner asks a question or saves a note. The browser keeps a request ID so a lost reply can be checked later.",
    example: "database",
  },
  {
    title: "Node.js API",
    icon: Network,
    info: "The API checks the learner and the requested action. It verifies the model’s cited passage against the authorized source list.",
    example: "knowledge",
  },
  {
    title: "PostgreSQL",
    icon: Database,
    info: "Row policies restrict lesson access. A unique learner and request ID pair keeps a retry from creating a second note.",
    example: "database",
  },
  {
    title: "Local AI",
    icon: Cpu,
    info: "In the independent lab, Qwen embeds passages and drafts answers from approved excerpts. Code checks reported rates against the worksheet.",
    example: "knowledge",
  },
  {
    title: "Background jobs",
    icon: Timer,
    info: "The demo schedules coaching reminders and simulates delivery. When a receipt is missing, the queue checks delivery before trying again.",
    example: "agents",
  },
] as const;
function Architecture({ jump }: { jump: Jump }) {
  const [index, select] = useState(1);
  const selected = nodes[index];
  return (
    <div className="cs-task">
      <h3>How Canopy fits together</h3>
      <p>
        Select a component to trace its responsibilities in the independent lab.
      </p>
      <div className="cs-map" role="group" aria-label="Architecture components">
        {nodes.map(({ title, icon: Icon }, i) => (
          <button
            aria-pressed={i === index}
            key={title}
            onClick={() => select(i)}
          >
            <Icon aria-hidden />
            {title}
          </button>
        ))}
      </div>
      <div className="cs-note" role="status">
        <strong>{selected.title}</strong>
        <p>{selected.info}</p>
      </div>
      <div className="cs-line">
        {index === 4 ? (
          <button className="cs-action" onClick={() => jump(165)}>
            Watch delivery recovery
          </button>
        ) : (
          <Link className="cs-action" to={"#" + selected.example}>
            Try this workflow
          </Link>
        )}
        <a
          href={"https://github.com/ElaiElaiElai1113/canopy-learning-lab/blob/main/CASE-STUDY.md#how-the-independent-lab-works"}
          target="_blank"
          rel="noreferrer"
        >
          Technical diagrams ↗
        </a>
      </div>
    </div>
  );
}

export function CanopyStudio({ anchor, jump }: { anchor: string; jump: Jump }) {
  const active = demoFor(anchor) ?? demos[0];
  return (
    <section
      id="canopy-studio"
      className="studio"
      aria-label="Canopy interactive showcase"
    >
      <header>
        <div>
          <Leaf aria-hidden />
          Canopy <span>/ Field school</span>
        </div>
        <small>Browser simulation · Sample data</small>
      </header>
      <div className="cs-shell">
        <nav aria-label="Canopy demonstrations">
          {demos.map(({ id, name, short, icon: Icon }) => (
            <Link
              key={id}
              to={"#" + id}
              aria-label={name}
              aria-current={active.id === id ? "location" : undefined}
            >
              <Icon aria-hidden />
              <span>{name}</span>
              <small>{short}</small>
            </Link>
          ))}
        </nav>
        <div className="cs-main">
          <div className="cs-top">
            <h2>{active.name}</h2>
            <button onClick={() => jump(active.seconds)}>
              <Play size={14} aria-hidden /> Watch clip
            </button>
          </div>
          {demos.map(({ id }) => (
            <div key={id} hidden={id !== active.id}>
              {id === "knowledge" ? (
                <SourceLab jump={jump} />
              ) : id === "agents" ? (
                <Agents />
              ) : id === "database" ? (
                <LearningTrace />
              ) : id === "voice" ? (
                <Voice jump={jump} />
              ) : id === "courses" ? (
                <Courses />
              ) : (
                <Architecture jump={jump} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
