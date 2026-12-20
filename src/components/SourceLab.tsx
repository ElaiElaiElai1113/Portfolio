import { useState } from "react";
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
  const [query, setQuery] = useState("mangrove roots");
  const terms = new Set(query.toLowerCase().match(/[a-z]{3,}/g));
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
      className="space-y-6 rounded-2xl border bg-card p-5 sm:p-8"
    >
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Watch a workflow"
      >
        {clips.map(([name, seconds]) => (
          <Button key={seconds} variant="outline" onClick={() => jump(seconds)}>
            {name}
          </Button>
        ))}
      </div>
      <div className="border-t pt-6">
        <p className="text-sm font-medium text-muted-foreground">
          Canopy · Interactive simulation
        </p>
        <h2 className="mt-2 text-2xl font-bold" id="source-lab">
          Which sources can the advisor use?
        </h2>
        <p className="mt-2 max-w-3xl">
          Approve the field briefing, then switch tracks. This browser example
          uses keyword matches. The video shows the local model ranking passages
          and writing a cited answer.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-4">
          <label className="block font-medium">
            Find a passage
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
                onClick={() => setField(t)}
              >
                {t ? "Field" : "Basics"}
              </Button>
            ))}
          </div>
          <Button variant="outline" onClick={() => setApproved(!approved)}>
            {approved ? "Withdraw approval" : "Approve briefing"}
          </Button>
        </div>
        <div
          role="status"
          aria-atomic="true"
          className="rounded-xl bg-muted p-5"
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
              <blockquote className="mt-4 text-xl leading-relaxed">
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
      <div className="flex flex-wrap gap-x-5 gap-y-2 border-t pt-4 underline">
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
