import assert from "node:assert/strict";
import test from "node:test";
import {
  airlines,
  airports,
  compareFares,
  initialFilters,
} from "../src/monthlyFares.js";

const year = (filters = {}) =>
  ["past", "next"].flatMap((period) => compareFares(period, filters));
const mean = (data) =>
  Math.round(data.reduce((sum, row) => sum + row.average, 0) / data.length);

test("monthly means agree with seasonal, weekly and carrier figures", () => {
  const all = year();
  assert.deepEqual(
    [0, 3, 6, 9].map((i) => mean(all.slice(i, i + 3))),
    [3050, 2000, 1650, 2100],
  );
  assert.equal(mean(year({ day: "weekday" })), 2000);
  assert.equal(mean(year({ day: "weekend" })), 2700);
  for (const [airline, expected] of Object.entries({
    TK: 2650,
    PC: 2100,
    XQ: 1950,
    VF: 1850,
  })) {
    assert.equal(mean(year({ airline })), expected);
  }
  assert.deepEqual(
    compareFares("past", { day: "weekend" }).map((row) => row.average),
    [3200, 3100, 3000, 2800, 2900, 2700],
  );
});

test("the two windows are consecutive and keep their own extremes", () => {
  const past = compareFares("past", initialFilters);
  const next = compareFares("next", initialFilters);
  const ordered = [...past, ...next].map(
    ({ month, year }) => year * 12 + month,
  );
  assert.ok(ordered.every((n, i) => n === ordered[0] + i));
  assert.equal(Math.min(...past.map((d) => d.low)), 1090);
  assert.equal(Math.max(...past.map((d) => d.high)), 5990);
  const min = next.reduce((a, b) => (a.low < b.low ? a : b));
  const max = next.reduce((a, b) => (a.high > b.high ? a : b));
  assert.deepEqual(
    [min.year, min.month, min.cheapest.lowDay, min.low],
    [2027, 2, 9, 1150],
  );
  assert.deepEqual(
    [max.year, max.month, max.highest.highDay, max.high],
    [2027, 5, 15, 6250],
  );
  assert.equal(next[1].low, 1249);
  assert.equal(next[1].cheapest.airline, "PC");
});

test("every filter combination has valid prices, days and a matching carrier, or no inventory", () => {
  for (const airline of ["", ...Object.keys(airlines)])
    for (const airport of ["", ...Object.keys(airports)])
      for (const cabin of ["", "Ekonomi", "Business"])
        for (const day of ["", "weekday", "weekend"]) {
          const filters = { airline, airport, cabin, day };
          const rows = year(filters);
          const fromIST =
            airport === "IST" || airline === "TK" || cabin === "Business";
          const fromSAW = airport === "SAW" || (airline && airline !== "TK");
          assert.equal(
            rows.length,
            fromIST && fromSAW ? 0 : 12,
            JSON.stringify(filters),
          );
          for (const row of rows) {
            assert.ok(
              row.low > 0 && row.low <= row.average && row.average <= row.high,
            );
            for (const [offer, date] of [
              [row.cheapest, row.cheapest.lowDay],
              [row.highest, row.highest.highDay],
            ]) {
              for (const [field, value] of Object.entries(filters))
                if (value) assert.equal(offer[field], value);
              const dt = new Date(row.year, row.month - 1, date);
              assert.equal(dt.getMonth() + 1, row.month);
              assert.equal(
                offer.day,
                [0, 6].includes(dt.getDay()) ? "weekend" : "weekday",
              );
              if (row.month === 12) assert.ok(date >= 25);
            }
          }
        }
});
