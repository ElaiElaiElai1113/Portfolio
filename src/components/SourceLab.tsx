import { useLayoutEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const passages = [
  "Mangrove roots slow tidal currents and trap fine sediment.",
  "To measure sediment, compare markers before and after each high tide.",
  "Record the survey date and photograph the same marked plot each week.",
];

const clips = [
  ["Watch retrieval", 30],
  ["Agent handoff", 50],
  ["Weekly coach", 115],
  ["Course access", 130],
  ["Media check", 160],
  ["Delivery recovery", 170],
  ["AI recovery", 185],
  ["Voice ledger", 200],
] as const;

export function SourceLab({ jump }: { jump: (seconds: number) => void }) {
  const [approved, setApproved] = useState(false);
  const [field, setField] = useState(true);
  const [query, setQuery] = useState("What do mangrove roots do?");
  const result = useRef<HTMLDivElement>(null);
  const reveal = useRef(false);
  useLayoutEffect(() => {
    if (!reveal.current) return;
    reveal.current = false;
    const panel = result.current;
    if (panel && panel.getBoundingClientRect().bottom > window.innerHeight) {
      panel.scrollIntoView({ block: "nearest", behavior: "instant" });
    }
  }, [approved, field]);

  const terms = new Set(
    query
      .toLowerCase()
      .match(/[a-z]{3,}/g)
      ?.filter(
        (term) =>
          ![
            "the",
            "and",
            "for",
            "how",
            "what",
            "are",
            "can",
            "where",
            "why",
          ].includes(term),
      ),
  );
  const allowed = approved && field;
  const [match] = (allowed ? passages : [])
    .map((text, index) => ({
      text,
      index,
      score: (text.toLowerCase().match(/[a-z]{3,}/g) ?? []).filter((word) =>
        terms.has(word),
      ).length,
    }))
    .filter((p) => p.score > 0)
    .sort((a, b) => b.score - a.score);

  return (
    <section
      aria-labelledby="source-lab"
      className="space-y-3 sm:space-y-6 rounded-2xl border bg-card p-5 sm:p-8"
    >
      <div>
        <h2 className="mt-2 text-2xl font-bold" id="source-lab">
          Who can read the briefing?
        </h2>
        <p className="mt-2 max-w-3xl text-sm sm:text-base">
          Approve the briefing, then switch learners. This demo matches keywords.
        </p>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="space-y-2 sm:space-y-4">
          <label className="block font-medium">
            Ask a question
            <Input
              type="search"
              className="mt-2"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Learner track"
          >
            {[true, false].map((t) => (
              <Button
                key={String(t)}
                variant={t === field ? "default" : "outline"}
                aria-pressed={t === field}
                onClick={() => {
                  reveal.current = field !== t;
                  setField(t);
                }}
              >
                {t ? "Field" : "Basics"}
              </Button>
            ))}
          </div>
          <Button
            variant="outline"
            onClick={() => {
              reveal.current = true;
              setApproved(!approved);
            }}
          >
            {approved ? "Withdraw approval" : "Approve briefing"}
          </Button>
        </div>
        <div
          ref={result}
          role="status"
          aria-atomic="true"
          className="scroll-mb-3 rounded-xl bg-muted p-4 sm:p-5"
        >
          <p className="text-sm font-medium">
            {!approved
              ? "Awaiting review"
              : field
                ? "Field access granted"
                : "Field access required"}
          </p>
          {match ? (
            <>
              <blockquote className="mt-2 text-lg leading-snug sm:mt-4 sm:text-xl sm:leading-relaxed">
                {match.text}
              </blockquote>
              <p className="mt-3 text-sm">
                Estuary survey briefing · Passage {match.index + 1}
              </p>
            </>
          ) : (
            <>
              <h3 className="mt-4 text-xl font-semibold">
                No eligible passage
              </h3>
              <p className="mt-2">
                {allowed
                  ? "Try “tide” or “survey date”."
                  : "No source text reaches the answer step."}
              </p>
            </>
          )}
        </div>
      </div>
      <details className="text-sm">
        <summary className="mb-3 cursor-pointer font-semibold">
          Watch more workflows
        </summary>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Watch a workflow"
        >
          {clips.map(([name, seconds]) => (
            <Button
              key={seconds}
              variant="outline"
              onClick={() => jump(seconds)}
            >
              {name}
            </Button>
          ))}
        </div>
      </details>
      <div className="flex flex-wrap gap-x-5 gap-y-2 border-t pt-4 underline text-sm">
        <a href="https://github.com/ElaiElaiElai1113/canopy-learning-lab/blob/a8fefd27d217f48a1d83a0aa07f387474da63d9b/evidence.test.js">
          Inspect the failure cases
        </a>
        <a href="https://github.com/ElaiElaiElai1113/canopy-learning-lab/blob/a8fefd27d217f48a1d83a0aa07f387474da63d9b/inference.js">
          Inspect retrieval code
        </a>
        <a href="https://github.com/ElaiElaiElai1113/canopy-learning-lab/blob/a8fefd27d217f48a1d83a0aa07f387474da63d9b/check-model.js">
          Local model check
        </a>
        <a href="https://github.com/ElaiElaiElai1113/canopy-learning-lab/actions/runs/50645656700">
          Studio CI · template mode
        </a>
      </div>
    </section>
  );
}
