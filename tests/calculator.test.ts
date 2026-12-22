import assert from "node:assert/strict";
import { test } from "node:test";
import { calculate, clampField, DEFAULTS } from "../src/lib/calculator.ts";
import { formatINR } from "../src/lib/format.ts";

const near = (actual: number, expected: number) =>
  assert.ok(Math.abs(actual - expected) < 0.01, `${actual} is not ${expected}`);

test("default monthly example, worked by hand", () => {
  const r = calculate(DEFAULTS);
  near(r.availableNights, 1200); // 40 x 30
  near(r.occupiedNights, 780); // 65%
  near(r.grossRevenue, 2_730_000); // 780 x 3,500
  near(r.revPar, 2275); // 3,500 x 65%
  near(r.otaRevenue, 1_638_000); // 60%
  near(r.otaCommission, 294_840); // 18%
  near(r.commissionSaved, 58_968); // 20% of commission
});

test("revenue split always adds back to gross", () => {
  for (const period of ["month", "quarter", "year"] as const) {
    const r = calculate({ ...DEFAULTS, rooms: 73, adr: 4999, occupancy: 58, otaShare: 37, commission: 22, period });
    near(r.directRevenue + r.otaNet + r.otaCommission, r.grossRevenue);
  }
});

test("RevPAR does not depend on the period", () => {
  near(calculate({ ...DEFAULTS, period: "year" }).revPar, calculate(DEFAULTS).revPar);
});

test("zero and full edge cases", () => {
  assert.equal(calculate({ ...DEFAULTS, occupancy: 0 }).grossRevenue, 0);
  assert.equal(calculate({ ...DEFAULTS, rooms: 0 }).revPar, 0);
  const all = calculate({ ...DEFAULTS, directShift: 100 });
  near(all.commissionSaved, all.otaCommission);
});

test("inputs are clamped to their limits", () => {
  assert.equal(clampField("occupancy", 140), 100);
  assert.equal(clampField("rooms", -4), 1);
  assert.equal(clampField("adr", Number.NaN), 500);
});

test("uses Indian digit grouping", () => {
  assert.equal(formatINR(2_730_000).replace(/\s/g, ""), "₹27,30,000");
});
