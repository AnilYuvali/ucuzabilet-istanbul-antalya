import test from "node:test";
import assert from "node:assert/strict";
import {
  carriers,
  compareCarriers,
  departures,
} from "../src/airlineSchedule.js";

test("weekly averages, daily departures and lowest fares match the route copy", () => {
  assert.deepEqual(
    compareCarriers({}).map((c) => [c.code, c.count, c.average, c.low]),
    [
      ["TK", 12, 2900, 2450],
      ["PC", 10, 1950, 1690],
      ["VF", 8, 2050, 1490],
      ["XQ", 5, 2200, 1590],
    ],
  );
  assert.deepEqual(
    compareCarriers({ sort: "price" }).map((c) => c.code),
    ["PC", "VF", "XQ", "TK"],
  );
});
test("each filtered day and class agrees with its departure list", () => {
  for (const carrier of carriers) {
    for (let day = 0; day < 7; day++) {
      for (const cabin of carrier.cabins) {
        const rows = compareCarriers({ day, cabin, airport: carrier.airport });
        const row = rows.find((c) => c.code === carrier.code);
        const flights = departures(carrier, cabin, day);
        assert.equal(row.count, flights.length);
        assert.equal(row.low, Math.min(...flights.map((f) => f.price)));
        assert.equal(
          row.average,
          Math.round(
            flights.reduce((sum, f) => sum + f.price, 0) / flights.length,
          ),
        );
        assert.equal(new Set(flights.map((f) => f.time)).size, row.count);
      }
    }
  }
  assert.deepEqual(compareCarriers({ airport: "SAW", cabin: "Business" }), []);
  assert.deepEqual(
    compareCarriers({ cabin: "Business" }).map((c) => c.code),
    ["TK"],
  );
});
test("Tuesday departures include the four direct flights and handle midnight", () => {
  for (const [code, time, price] of [
    ["PC", "06:15", 1890],
    ["TK", "07:05", 2450],
    ["XQ", "09:20", 1790],
    ["VF", "21:55", 1490],
  ]) {
    const flights = departures(
      carriers.find((c) => c.code === code),
      "Ekonomi",
      2,
    );
    assert.equal(flights.find((f) => f.time === time).price, price);
    if (code === "PC") assert.equal(flights.at(-1).nextDay, true);
  }
});

test("route durations agree with arrival times, including next-day arrivals", () => {
  const durations = { TK: 80, PC: 75, VF: 80, XQ: 76 };
  const toMinutes = (time) => {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
  };
  for (const carrier of compareCarriers({})) {
    assert.equal(carrier.duration, durations[carrier.code]);
    for (const flight of departures(carrier, "Ekonomi", 2)) {
      const arrival = toMinutes(flight.arrival) + (flight.nextDay ? 1440 : 0);
      assert.equal(arrival - toMinutes(flight.time), carrier.duration);
    }
  }
});
