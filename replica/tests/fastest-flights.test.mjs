import assert from "node:assert/strict";
import test from "node:test";
import {
  compareFlights,
  datedDepartures,
  flightDate,
  flightSummary,
} from "../src/fastestSchedule.js";
import { departures } from "../src/airlineSchedule.js";
import { flightsOn } from "../src/lowestFares.js";

test("the four shortest direct flights match the copy, fares and duration gaps", () => {
  const rows = compareFlights({ sort: "duration" });
  assert.equal(flightDate.getTime(), new Date(2026, 11, 31).getTime());
  assert.deepEqual(
    rows.map(({ carrier, time, arrival, duration, difference, price }) => [
      carrier.code,
      carrier.airport,
      time,
      arrival,
      duration,
      difference,
      price,
    ]),
    [
      ["PC", "SAW", "13:20", "14:30", 70, 0, 2350],
      ["XQ", "SAW", "16:05", "17:20", 75, 5, 2490],
      ["TK", "IST", "18:40", "20:00", 80, 10, 3150],
      ["VF", "SAW", "15:45", "17:10", 85, 15, 2190],
    ],
  );
});

test("sorting and airport filtering keep speed and price distinctions", () => {
  const rows = compareFlights({ sort: "price", airport: "SAW" });
  assert.deepEqual(
    rows.map((f) => f.carrier.code),
    ["VF", "PC", "XQ"],
  );
  assert.deepEqual(
    rows.map((f) => f.cheapest),
    [true, false, false],
  );
  assert.deepEqual(
    rows.map((f) => f.difference),
    [15, 0, 5],
  );
  const byTime = compareFlights({ sort: "time" });
  assert.deepEqual(
    byTime.map((f) => f.carrier.code),
    ["PC", "VF", "XQ", "TK"],
  );
});

test("Business changes only the Turkish Airlines fare, never the scheduled duration", () => {
  const rows = compareFlights({ sort: "duration", business: true });
  assert.deepEqual(
    rows.map((f) => f.price),
    [2350, 2490, 7900, 2190],
  );
  const filtered = compareFlights({
    sort: "price",
    airport: "IST",
    business: true,
  });
  assert.equal(filtered.length, 1);
  const [tk] = filtered;
  assert.equal(tk.cabin, "Business");
  assert.equal(tk.duration, 80);
  assert.equal(tk.difference, 10);
  assert.equal(tk.cheapest, false);
  assert.equal(tk.price, 7900);
  assert.equal(
    datedDepartures(tk.carrier, tk.cabin, flightDate).find(
      (f) => f.time === tk.time,
    ).price,
    tk.price,
  );
});

test("date search and the airline schedule include the same flights only on 31 December", () => {
  const flights = flightsOn(flightDate);
  const nextWeek = new Date(2027, 0, 7);
  for (const {
    carrier,
    cabin,
    duration,
    time,
    price,
    arrival,
  } of compareFlights({ sort: "duration" })) {
    const daily = flights.filter((f) => f.carrier === carrier);
    assert.equal(daily.length, carrier.times.length);
    assert.equal(Math.min(...daily.map((f) => f.duration)), duration);
    const flight = daily.find((f) => f.time === time);
    assert.equal(flight.price, price);
    assert.equal(flight.arrival, arrival);
    assert.deepEqual(
      datedDepartures(carrier, cabin, nextWeek),
      departures(carrier, cabin, nextWeek.getDay()),
    );
  }
});

test("summary compares the fastest flight with the biggest saving independently of sort", () => {
  for (const sort of ["duration", "time", "price"]) {
    const { fastest, alternative } = flightSummary(compareFlights({ sort }));
    assert.equal(fastest.carrier.code, "PC");
    assert.equal(alternative.carrier.code, "VF");
    assert.equal(alternative.duration - fastest.duration, 15);
    assert.equal(fastest.price - alternative.price, 160);
  }
  const single = flightSummary(compareFlights({ airport: "IST" }));
  assert.equal(single.fastest.carrier.code, "TK");
  assert.equal(single.alternative, undefined);
  const noSaving = flightSummary(
    compareFlights({}).filter((f) => f.carrier.code !== "VF"),
  );
  assert.equal(noSaving.alternative.carrier.code, "XQ");
  assert.ok(noSaving.alternative.price > noSaving.fastest.price);
});
