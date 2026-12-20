import * as Dialog from "@radix-ui/react-dialog";
import { useState, useRef, useLayoutEffect, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowLeftRight,
  RotateCcw,
  ShieldCheck,
  Search,
} from "lucide-react";

// Local sample data illustrates one inventory problem without using dealer records.
const saved = { vehicle: "Honda Civic", stock: "A-1042", path: "/cars/248" };
const scenarios = {
  collision: { ...saved, vehicle: "Toyota Corolla", path: "/cars/591" },
  same: saved,
  missing: { ...saved, path: "" },
};
const labels = {
  collision: "Shared stock #",
  same: "Same listing",
  missing: "Missing path",
};
type Listing = typeof saved;
type Field = keyof Listing;

function compare(incoming: Listing) {
  const values = {
    vehicle: incoming.vehicle,
    stock: incoming.stock.trim().toUpperCase(),
    path: incoming.path.trim(),
  };
  const { vehicle, stock, path } = values;
  const valid = {
    vehicle: true,
    stock: /^[A-Z0-9-]+$/.test(stock),
    path: /^\/cars\/\d+$/.test(path),
  };
  const highlight = (key: Field) =>
    !valid[key] ? "invalid" : values[key] === saved[key] ? "same" : "different";
  function result(
    tone: "review" | "keep" | "match",
    title: string,
    reason: string,
  ) {
    return { tone, title, reason, highlight };
  }
  if (!stock || !path)
    return result(
      "review",
      "Hold for review",
      "A stock number and a source path are both required.",
    );
  if (!valid.stock || !valid.path)
    return result(
      "review",
      "Check the format",
      "Use letters, digits or hyphens for stock and a path like /cars/248.",
    );
  if (path !== saved.path)
    return result(
      "keep",
      "Keep both listings",
      stock === saved.stock
        ? "The paths differ. A shared stock number alone can’t justify a merge."
        : "Both the stock numbers and paths differ. Treat these as separate records.",
    );
  if (stock !== saved.stock || vehicle !== saved.vehicle)
    return result(
      "review",
      "Hold for review",
      "The same source path has conflicting details. Verify the vehicle before updating it.",
    );
  return result(
    "match",
    "Possible duplicate",
    "All three fields agree. Flag this pair for confirmation before merging.",
  );
}

function Vehicle({ model }: { model: string }) {
  return model === saved.vehicle ? (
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
  ) : (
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
  );
}

export function InventoryExample({ children, inline }: { children: ReactNode; inline?: boolean }) {
  const [incoming, setIncoming] = useState(scenarios.collision);
  const [outcome, setOutcome] = useState<ReturnType<typeof compare>>();
  const result = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (outcome) result.current?.scrollIntoView?.({ block: "nearest" });
  }, [outcome]);
  function change(listing: Listing) {
    setIncoming(listing);
    setOutcome(undefined);
  }
  function field(key: Field) {
    return {
      value: incoming[key],
      id: key,
      className: outcome?.highlight(key),
      onChange: (
        event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
      ) => change({ ...incoming, [key]: event.target.value }),
    };
  }
  const Icon = outcome
    ? outcome.tone === "review"
      ? Search
      : ShieldCheck
    : ArrowLeftRight;
  return (
    <>
      <div className="label">EasyDrive · Sample data</div>
      {inline ? <h2>Should these listings merge?</h2> : <Dialog.Title>Should these listings merge?</Dialog.Title>}
      <p>
        Edit the incoming listing or try a scenario. This simplified example
        runs in your browser.
      </p>
      <div className="presets" role="group" aria-label="Sample scenarios">
        {(Object.keys(scenarios) as (keyof typeof scenarios)[]).map((key) => (
          <button
            key={key}
            aria-pressed={(Object.keys(saved) as Field[]).every(
              (k) => scenarios[key][k] === incoming[k],
            )}
            onClick={() => change(scenarios[key])}
          >
            {labels[key]}
          </button>
        ))}
      </div>
      <form
        id="simulator"
        onSubmit={(e) => {
          e.preventDefault();
          setOutcome(compare(incoming));
        }}
      >
        <div className="compare">
          <div className="listing">
            <Vehicle model={saved.vehicle} />
            <h3>Saved listing</h3>
            <div className="datum">
              Vehicle
              <strong className={outcome?.highlight("vehicle")}>
                {saved.vehicle}
              </strong>
            </div>
            <div className="datum">
              Stock number
              <code className={outcome?.highlight("stock")}>{saved.stock}</code>
            </div>
            <div className="datum">
              Source path
              <code className={outcome?.highlight("path")}>{saved.path}</code>
            </div>
          </div>
          <div className="listing">
            <Vehicle model={incoming.vehicle} />
            <h3>Incoming listing</h3>
            <label>
              Vehicle
              <select {...field("vehicle")}>
                <option>Toyota Corolla</option>
                <option>Honda Civic</option>
              </select>
            </label>
            <label>
              Stock number
              <input
                {...field("stock")}
                maxLength={16}
                autoComplete="off"
                spellCheck={false}
                placeholder="A-1042"
              />
            </label>
            <label>
              Source path
              <input
                {...field("path")}
                maxLength={40}
                autoComplete="off"
                spellCheck={false}
                placeholder="/cars/…"
              />
            </label>
          </div>
        </div>
        <div
          ref={result}
          id="result"
          className={outcome ? "result pop" : "result"}
          role="status"
          aria-atomic="true"
          data-tone={outcome?.tone}
        >
          <span>
            <Icon aria-hidden="true" />
          </span>
          <div>
            <strong>{outcome?.title ?? "Ready to compare"}</strong>
            <p>
              {outcome?.reason ??
                "Is the stock number enough to identify a vehicle?"}
            </p>
          </div>
        </div>
        <div className="row">
          <button className="btn blue" type="submit">
            Check listings <ArrowRight aria-hidden="true" />
          </button>
          <button
            className="plain"
            type="button"
            id="reset"
            onClick={() => change(scenarios.collision)}
          >
            <RotateCcw aria-hidden="true" />
            Reset
          </button>
          {children}
        </div>
      </form>
    </>
  );
}
