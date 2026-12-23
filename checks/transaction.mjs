import test from "node:test";
import assert from "node:assert/strict";
import { race } from "../public/labs/credit-race.mjs";

for (const [cost, count, balance] of [
  [80, 1, 20],
  [50, 2, 0],
  [40, 2, 20],
]) {
  test("concurrent orders of " + cost + " and an identical retry", async () => {
    const result = await race(cost);
    assert.deepEqual(
      result.orders.map((o) => o.order),
      ["A", "B"],
    );
    assert.equal(result.status, "Replayed");
    assert.equal(result.balance, balance);
    assert.equal(result.ledger.length, count);
    assert.equal(result.orders.filter((o) => o.status === "Declined").length, 2 - count);
    const purchases = result.ledger.map((l) => l.purchase);
    assert.ok(purchases.includes(result.retry));
    assert.equal(new Set(purchases).size, count);
    assert.equal(
      result.ledger.reduce((sum, l) => sum + l.cost, balance),
      100,
    );
  });
}
test("reject a negative amount before starting any worker", async () => {
  await assert.rejects(race(-1), /Unsupported/);
});
test("separate concurrent runs get separate databases", async () => {
  const results = await Promise.all([race(50), race(80)]);
  assert.deepEqual(
    results.map((r) => r.balance),
    [0, 20],
  );
});
