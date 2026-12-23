// Run locally with Node 24: node credit-race.mjs
import { DatabaseSync } from "node:sqlite";
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";
import { mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { pathToFileURL } from "node:url";

function spend(db, order, cost) {
  db.exec("BEGIN IMMEDIATE");
  try {
    const prior = db.prepare("SELECT cost FROM ledger WHERE purchase=?").get(order);
    if (prior && prior.cost !== cost) throw new Error("Conflicting retry");
    const posted =
      !prior &&
      db.prepare("UPDATE wallet SET balance=balance-? WHERE id=1 AND balance>=?").run(cost, cost).changes;
    if (posted) db.prepare("INSERT INTO ledger VALUES (?, ?)").run(order, cost);
    db.exec("COMMIT");
    return prior ? "Replayed" : posted ? "Posted" : "Declined";
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

if (!isMainThread && workerData?.creditLab) {
  const { file, gate, order, cost } = workerData;
  const connection = new DatabaseSync(file);
  try {
    connection.exec("PRAGMA busy_timeout=3000");
    const ready = new Int32Array(gate);
    parentPort.postMessage("ready");
    if (Atomics.wait(ready, 0, 0, 5000) === "timed-out") throw Error("Start timed out");
    parentPort.postMessage({ order, status: spend(connection, order, cost) });
  } finally {
    connection.close();
  }
}

export async function race(cost = 80) {
  if (![40, 50, 80].includes(cost)) throw Error("Unsupported amount");
  const dir = mkdtempSync(join(tmpdir(), "portfolio-lab-"));
  const file = join(dir, "demo.db");
  const jobs = [];
  let db;
  try {
    db = new DatabaseSync(file);
    db.exec(`CREATE TABLE wallet (id INTEGER PRIMARY KEY, balance INTEGER CHECK(balance>=0));
      CREATE TABLE ledger (purchase TEXT PRIMARY KEY, cost INTEGER NOT NULL);
      INSERT INTO wallet VALUES(1,100);`);
    const gate = new SharedArrayBuffer(4);
    let arrived = 0;
    const orders = await Promise.all(
      ["A", "B"].map(
        (order) =>
          new Promise((resolve, reject) => {
            const w = new Worker(new URL(import.meta.url), {
              workerData: { creditLab: true, file, order, cost, gate },
            });
            jobs.push(w);
            w.on("error", reject);
            w.on("exit", () => reject(Error("Worker stopped before reporting")));
            w.on("message", (result) => {
              if (result !== "ready") return resolve(result);
              if (++arrived === 2) {
                const ready = new Int32Array(gate);
                Atomics.store(ready, 0, 1);
                Atomics.notify(ready, 0);
              }
            });
          }),
      ),
    );
    const retry = orders.find((o) => o.status === "Posted").order;
    const status = spend(db, retry, cost);
    const ledger = db.prepare("SELECT purchase, cost FROM ledger ORDER BY rowid").all();
    const { balance } = db.prepare("SELECT balance FROM wallet").get();
    if (balance + ledger.reduce((n, r) => n + r.cost, 0) !== 100 || status !== "Replayed")
      throw Error("Reconciliation failed");
    return { opening: 100, orders, cost, ledger, balance, retry, status };
  } finally {
    await Promise.allSettled(jobs.map((w) => w.terminate()));
    db?.close();
    rmSync(dir, { recursive: true, force: true });
  }
}

if (isMainThread && process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  console.log(await race());
