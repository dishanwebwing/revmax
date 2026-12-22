import assert from "node:assert/strict";
import { test } from "node:test";
import { calculate, clampField, DEFAULTS, readEntry, roundedSplit } from "../src/lib/calculator.ts";
import { formatINR, formatNumber } from "../src/lib/format.ts";

const near = (actual: number, expected: number) =>
  assert.ok(Math.abs(actual - expected) < 0.01, `${actual} is not ${expected}`);

test("approved monthly example", () => {
  const r = calculate(DEFAULTS);
  near(r.availableNights, 1200);
  assert.equal(formatNumber(r.occupiedNights), "780");
  assert.equal(formatINR(r.grossRevenue), "₹27,30,000");
  assert.equal(formatINR(r.otaCommission), "₹2,94,840");
  assert.equal(formatINR(r.commissionSaved), "₹58,968");
  assert.equal(formatINR(r.revPar), "₹2,275");
});

test("approved quarterly example", () => {
  const r = calculate({ ...DEFAULTS, period: "quarter" });
  assert.equal(formatINR(r.grossRevenue), "₹81,90,000");
  assert.equal(formatINR(r.otaCommission), "₹8,84,520");
  assert.equal(formatINR(r.commissionSaved), "₹1,76,904");
});

test("approved yearly example", () => {
  const r = calculate({ ...DEFAULTS, period: "year" });
  assert.equal(formatINR(r.grossRevenue), "₹3,32,15,000");
  assert.equal(formatINR(r.otaCommission), "₹35,87,220");
  assert.equal(formatINR(r.commissionSaved), "₹7,17,444");
  near(r.revPar, 2275);
});

test("displayed parts always add up to the displayed total", () => {
  for (const period of ["month", "quarter", "year"] as const)
    for (const adr of [333, 4999, 12345, 200000])
      for (const share of [0, 33.3, 37, 100]) {
        const p = roundedSplit(calculate({ ...DEFAULTS, rooms: 73, adr, occupancy: 58.5, otaShare: share, commission: 17.5, period }));
        assert.equal(p.direct + p.otaNet + p.commission, p.gross);
      }
});

test("zero, full and very large inputs stay finite", () => {
  const cases = [
    { occupancy: 0 }, { occupancy: 100 }, { otaShare: 0 }, { otaShare: 100 }, { commission: 0 }, { directShift: 100 },
    { rooms: 2000, adr: 200000, occupancy: 100, period: "year" as const },
  ];
  for (const change of cases) for (const value of Object.values(calculate({ ...DEFAULTS, ...change }))) assert.ok(Number.isFinite(value) && value >= 0);
  assert.equal(calculate({ ...DEFAULTS, occupancy: 0 }).grossRevenue, 0);
  assert.equal(calculate({ ...DEFAULTS, otaShare: 0 }).commissionSaved, 0);
  assert.equal(formatINR(calculate({ ...DEFAULTS, rooms: 2000, adr: 200000, occupancy: 100, period: "year" }).grossRevenue), "₹1,46,00,00,00,000");
});

test("typed entries", () => {
  assert.deepEqual(readEntry("adr", "₹12,500"), { value: 12500 });
  assert.deepEqual(readEntry("commission", "18.5"), { value: 18.5 });
  // A stray decimal point must never turn 18.5 rooms into 185.
  assert.equal(readEntry("rooms", "18.5").value, null);
  for (const bad of ["", "abc", "12a", "-4", "1e5", "."]) {
    const entry = readEntry("rooms", bad);
    assert.equal(entry.value, null, bad);
    assert.ok(entry.problem, bad);
  }
  assert.equal(readEntry("occupancy", "400").value, 100);
  assert.ok(readEntry("occupancy", "400").problem);
  assert.equal(readEntry("rooms", "0").value, 1);
});

test("inputs are clamped to their limits", () => {
  assert.equal(clampField("occupancy", 140), 100);
  assert.equal(clampField("rooms", -4), 1);
  assert.equal(clampField("adr", Number.NaN), 100);
});
