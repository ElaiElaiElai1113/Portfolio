import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const stages = {
  ready: "Ready to save",
  lost: "No confirmation",
  retried: "Original receipt returned",
};

export function LearningTrace() {
  const [learner, setLearner] = useState<"Fern" | "Reed">("Reed");
  const [stage, setStage] = useState<keyof typeof stages>("ready");
  const [attempts, setAttempts] = useState(0);
  // Each retry batch repeats the same learner-scoped requests.
  const saved = new Set(
    Array.from(
      { length: Math.min(attempts, 16) },
      (_, i) => (i % 2 ? "Reed" : "Fern") + ":A17",
    ),
  );
  const field = learner === "Reed";
  const pending = stage === "lost";
  const nodes = [
    ["Browser", field ? stages[stage] : "Read only in this example"],
    [
      "API",
      field
        ? stage === "retried"
          ? "Same request ID"
          : "Field access"
        : "Basic access",
    ],
    [
      "PostgreSQL",
      field && stage !== "ready" ? "1 saved note" : "0 saved notes",
    ],
  ];

  return (
    <section
      aria-labelledby="trace-heading"
      className="rounded-2xl border bg-card p-5 sm:p-8"
    >
      <p className="text-sm font-medium text-muted-foreground">
        Canopy · Interactive simulation
      </p>
      <h2 id="trace-heading" className="mt-2 text-2xl font-bold">
        Did that save go through?
      </h2>
      <p className="mt-3 max-w-2xl">
        Lose Reed’s confirmation, switch to Fern, then switch back and retry.
        This browser simulation mirrors the PostgreSQL demo.
      </p>
      <div
        className="mt-5 flex gap-2"
        role="group"
        aria-label="Choose a learner"
      >
        {(["Reed", "Fern"] as const).map((name) => (
          <Button
            key={name}
            variant={learner === name ? "default" : "outline"}
            aria-pressed={learner === name}
            onClick={() => setLearner(name)}
          >
            {name}
          </Button>
        ))}
      </div>
      <div role="status" aria-atomic="true" className="my-5">
        <p>
          {learner} can see {field ? "2 sources" : "1 source"} for “mangrove”.
        </p>
        <ol className="mt-3 flex flex-col gap-2 sm:flex-row">
          {nodes.map(([title, detail], index) => (
            <li
              key={title}
              className="flex flex-1 flex-col items-center gap-2 sm:flex-row"
            >
              {index > 0 && (
                <ArrowRight
                  aria-hidden
                  className="h-4 shrink-0 rotate-90 sm:rotate-0"
                />
              )}
              <div className="h-full w-full rounded-lg bg-muted p-3 sm:p-4">
                <strong className="block text-sm">{title}</strong>
                {detail}
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="flex flex-wrap gap-3">
        {field && (
          <Button
            aria-disabled={stage === "retried"}
            onClick={() => {
              if (stage !== "retried") setStage(pending ? "retried" : "lost");
            }}
          >
            {stage === "retried"
              ? "Saved once"
              : pending
                ? "Retry save"
                : "Lose the reply"}
          </Button>
        )}
        <Button
          variant="outline"
          onClick={() => {
            setAttempts(0);
            setStage("ready");
            setLearner("Reed");
          }}
        >
          Reset example
        </Button>
      </div>
      <div className="mt-6 rounded-lg bg-muted p-4">
        <h3 className="font-semibold">Canopy concurrency test</h3>
        <p className="mt-1">
          I sent 16 parallel requests using one request ID across two learners.
          PostgreSQL stored two notes, one per learner. The other 14 requests
          returned the existing notes.
        </p>
        <div className="cs-line">
          <Button onClick={() => setAttempts((n) => n + 16)}>
            {attempts ? "Replay 16 requests" : "Simulate 16 saves"}
          </Button>
          <span aria-live="polite">
            {attempts > 0 &&
              saved.size +
                " saved notes · " +
                (attempts - saved.size) +
                " replays"}
          </span>
        </div>
        <p className="text-sm mt-2">
          The simulation groups requests by learner and request ID. The linked
          test runs against PostgreSQL.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 underline">
          <a href="https://github.com/ElaiElaiElai1113/canopy-learning-lab/blob/a8fefd27d217f48a1d83a0aa07f387474da63d9b/lab.test.js#L54-L64">
            Read the test
          </a>
          <a href="https://github.com/ElaiElaiElai1113/canopy-learning-lab/actions/runs/50645656700">
            See the CI run
          </a>
          <a href="https://github.com/ElaiElaiElai1113/canopy-learning-lab/blob/a8fefd27d217f48a1d83a0aa07f387474da63d9b/CASE-STUDY.md#how-the-independent-lab-works">
            Architecture diagrams
          </a>
        </div>
      </div>
      <nav
        aria-label="Related engineering studies"
        className="mt-6 flex flex-wrap gap-5 border-t pt-4 underline"
      >
        <Link to="/projects/ai-onboarding">Editable onboarding</Link>
        <Link to="/projects/ai-evaluation">AI evaluation</Link>
        <Link to="/experience#learning-platform">My role on the team</Link>
      </nav>
    </section>
  );
}
