import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { track } from "@/lib/measurement";
type Result = {
  cost: number;
  opening: number;
  balance: number;
  retry: string;
  status: string;
  orders: { order: string; status: string }[];
  ledger: { purchase: string; cost: number }[];
};
export function CreditRace() {
  const [cost, choose] = useState(80);
  const [result, set] = useState<Result>();
  const [state, update] = useState("ready");
  const busy = state === "running";
  async function run() {
    update("running");
    set(undefined);
    try {
      const response = await fetch("/api/race", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cost }),
        signal: AbortSignal.timeout(12000),
      });
      if (!response.ok) throw Error();
      const data: Result = await response.json();
      if (data.cost !== cost || data.balance + data.ledger.reduce((sum, l) => sum + l.cost, 0) !== 100)
        throw Error();
      set(data);
      update("done");
      track("race_completed");
    } catch {
      update("error");
    }
  }
  return (
    <section className="portfolio race16" id="transaction-lab" tabIndex={-1}>
      <div>
        <span className="kicker10">Independent SQLite lab</span>
        <h2>Can both orders clear?</h2>
        <p>
          Start with 100 credits. Two database connections try to spend at the same time. The winner locks the
          wallet, checks the balance and posts a debit in one transaction.
        </p>
        <p>
          This recreation uses a fresh database and sample orders for every run. The client system uses
          different infrastructure.
        </p>
        <a href="/labs/credit-race.mjs" target="_blank" rel="noreferrer">
          Inspect the runnable source <ArrowUpRight />
        </a>
      </div>
      <div className="bench16">
        <fieldset disabled={busy}>
          <legend>Credits per order</legend>
          {[40, 50, 80].map((c) => (
            <button
              key={c}
              aria-pressed={cost === c}
              onClick={() => {
                choose(c);
                set(undefined);
                update("ready");
              }}
            >
              {c}
            </button>
          ))}
        </fieldset>
        <button disabled={busy} className="btn blue" onClick={run}>
          <Play />
          {busy ? "Running transactions…" : state === "error" ? "Retry race" : "Run database race"}
        </button>
        <div role="status" aria-live="polite">
          {state === "error" && (
            <p>The database is busy or unavailable. Please retry, or run the linked example locally.</p>
          )}
          {result && (
            <>
              {result.orders.map((o) => (
                <div key={o.order}>
                  Order {o.order}
                  <strong>{o.status}</strong>
                </div>
              ))}
              <div>
                Retry {result.retry}
                <strong>{result.status} · no debit</strong>
              </div>
              <p>Ledger in posting order</p>
              {result.ledger.map((l) => (
                <div key={l.purchase}>
                  Purchase {l.purchase}
                  <strong>−{l.cost}</strong>
                </div>
              ))}
              <div className="balance16">
                100 − {result.opening - result.balance}
                <strong>{result.balance} credits left</strong>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
