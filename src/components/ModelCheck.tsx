import { useState } from "react";
import { CircleCheck, CircleHelp, CircleAlert, Play } from "lucide-react";

const cases = [
  { name: "Conflicting target", before: 4, after: 6, proposed: 60, proposedAfter: 60, target: 75 },
  { name: "Saved data", before: 6, after: 9, proposed: 60, proposedAfter: 90, target: null },
  { name: "Missing data", before: null, after: null, proposed: null, proposedAfter: null, target: null },
];

export function ModelCheck({ jump }: { jump: (seconds: number) => void }) {
  const [selected, setSelected] = useState(0);
  const record = cases[selected];
  const before = record.before === null ? null : record.before * 10;
  const after = record.after === null ? null : record.after * 10;
  const mismatch = before !== record.proposed || after !== record.proposedAfter;
  const missing = before === null;
  const Icon = missing ? CircleHelp : mismatch ? CircleAlert : CircleCheck;

  return (
    <section
      aria-labelledby="model-title"
      className="min-w-0 rounded-2xl bg-[#103d35] p-5 text-white sm:p-7"
    >
      <p className="text-xs font-bold uppercase tracking-[.14em] text-[#a3e6ca]">
        Recorded Qwen responses
      </p>
      <h2 id="model-title" className="mt-2 text-2xl font-semibold sm:text-3xl">
        Would you trust this report?
      </h2>
      <div role="group" aria-label="Choose evidence" className="mt-5 grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:gap-2">
        {cases.map(({ name }, index) => (
          <button
            key={name}
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
            className="min-h-12 rounded-lg border border-white/40 px-1 text-[13px] leading-tight sm:min-h-11 sm:px-3 sm:text-sm font-medium hover:border-white focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-white aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-[#103d35]"
          >
            {name}
          </button>
        ))}
      </div>
      <div role="region" aria-label="Model review" aria-live="polite" aria-atomic="true">
        <p className="my-4 text-sm text-[#d4eee6]">
          {missing ? "No attendance worksheet on file." :
            <>Attendance · {record.before}/10 then {record.after}/10{record.target && <> · Target {record.target}%</>}</>}
        </p>
        <dl className="divide-y divide-white/20 border-y border-white/20">
          {[
            ["Model output", missing ? "Abstained" : record.proposed + "% → " + record.proposedAfter + "%"],
            ["Recalculated", missing ? "Unknown" : before + "% → " + after + "%"],
          ].map(([label, value]) => (
            <div key={label} className="flex flex-wrap items-center justify-between gap-x-2 py-3">
              <dt className="text-sm text-[#d4eee6]">{label}</dt>
              <dd className="text-xl min-[370px]:text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">{value}</dd>
            </div>
          ))}
        </dl>
        <p className={"mt-4 flex items-center gap-2 font-semibold " + (mismatch ? "text-[#ffd08a]" : "text-[#a3e6ca]")}>
          <Icon size={19} aria-hidden />
          {missing ? "Ask for a worksheet" : mismatch ? "Hold for review" : "Use the saved counts"}
        </p>
        <p className="mt-1 text-base leading-6">
          {missing
            ? "The model declined to guess. Ask the instructor for the record before reporting a rate."
            : mismatch
              ? "Four of ten attended the first visit. The model used the second rate twice. My check flagged the error."
              : "Both rates match the worksheet. The counts alone can’t explain why attendance changed."}
        </p>
      </div>
      <button className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4 focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-white" onClick={() => jump(70)}>
        <Play size={16} aria-hidden /> Watch model check
      </button>
    </section>
  );
}
