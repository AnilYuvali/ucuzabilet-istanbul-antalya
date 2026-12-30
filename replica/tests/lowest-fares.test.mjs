import assert from "node:assert/strict";
import test from "node:test";
import { compareCarriers } from "../src/airlineSchedule.js";
import {
  airlinesFirst,
  cheapestFlights,
  flightsOn,
  returnsOn,
  roundTrips,
} from "../src/lowestFares.js";

const day = (date, month = 1, year = 2027) => new Date(year, month - 1, date);
const season = { from: day(31, 12, 2026), to: day(30, 6) };
const row = ({ carrier, date, time, price }) => [
  carrier.code,
  date.getDate(),
  time,
  price,
];

test("the cheapest flights are the ones the section copy quotes", () => {
  const flights = cheapestFlights({ ...season, to: day(31) });
  assert.deepEqual(flights.slice(0, 4).map(row), [
    ["VF", 12, "07:30", 1490],
    ["VF", 12, "21:55", 1490],
    ["XQ", 13, "09:15", 1590],
    ["PC", 14, "10:45", 1690],
  ]);
  assert.deepEqual(flights[0].carrier.airport, "SAW");
  // Everything else costs more than the fourth row.
  assert.ok(flights[4].price > 1690);
  for (let i = 1; i < flights.length; i++)
    assert.ok(flights[i].price >= flights[i - 1].price);
});

test("each airline's lowest fare is on the day and time in the copy", () => {
  const quoted = {
    VF: [12, "07:30", 1490, "SAW"],
    XQ: [13, "09:15", 1590, "SAW"],
    PC: [14, "10:45", 1690, "SAW"],
    TK: [15, "06:50", 2450, "IST"],
  };
  for (const { code, low } of compareCarriers({})) {
    const [first, next] = cheapestFlights({ ...season, airline: code });
    const [date, time, price, airport] = quoted[code];
    assert.deepEqual(row(first), [code, date, time, price]);
    assert.equal(first.date.getMonth(), 0);
    assert.equal(first.carrier.airport, airport);
    assert.equal(price, low);
    // No other day reaches that fare.
    assert.ok(next.price > price || +next.date === +first.date);
  }
});

test("one-way flights are listed for a day or for a span of days", () => {
  const thursday = cheapestFlights({ from: day(14) });
  assert.equal(thursday.length, 36);
  assert.ok(thursday.every((flight) => +flight.date === +day(14)));
  assert.deepEqual(row(thursday[0]), ["PC", 14, "10:45", 1690]);

  const week = cheapestFlights({ from: day(12), to: day(19) });
  assert.equal(week.length, 8 * 35 + 4);
  assert.ok(week.every(({ date }) => date >= day(12) && date <= day(19)));
  assert.equal(
    cheapestFlights({ from: day(12), to: day(19), airline: "XQ" }).length,
    8 * 5 + 1,
  );
});

test("departures keep the weekly schedule, with arrivals after take-off", () => {
  for (const date of [day(31, 12, 2026), day(12), day(30), day(15, 6)]) {
    const flights = flightsOn(date);
    for (const carrier of compareCarriers({})) {
      const own = flights.filter((f) => f.carrier.code === carrier.code);
      assert.ok(own.length >= carrier.count);
      assert.equal(new Set(own.map((f) => f.time)).size, own.length);
      assert.ok(own.every((f) => f.price >= carrier.low));
    }
  }
  const [extra] = flightsOn(day(12)).filter((f) => f.time === "07:30");
  assert.equal(extra.arrival, "08:50");
  assert.equal(extra.nextDay, false);
});

test("a return date pairs each departure with the airline's cheapest flight back", () => {
  const from = day(12);
  const to = day(19);
  const trips = roundTrips({ from, to });
  assert.equal(trips.length, flightsOn(from).length);
  for (const [index, { carrier, legs, price }] of trips.entries()) {
    const [out, back] = legs;
    assert.equal(+out.date, +from);
    assert.equal(+back.date, +to);
    assert.equal(out.carrier, carrier);
    assert.equal(back.carrier, carrier);
    assert.equal(price, out.price + back.price);
    const own = returnsOn(to).filter((flight) => flight.carrier === carrier);
    assert.equal(back.price, Math.min(...own.map((flight) => flight.price)));
    if (index) assert.ok(price >= trips[index - 1].price);
  }
  // The two quoted AJet departures still lead, at the same total.
  assert.deepEqual(
    trips.slice(0, 2).map((trip) => [trip.carrier.code, trip.legs[0].time]),
    [
      ["VF", "07:30"],
      ["VF", "21:55"],
    ],
  );
  assert.equal(trips[0].price, trips[1].price);
  assert.ok(trips[2].price > trips[0].price);

  const thy = roundTrips({ from, to, airline: "TK" });
  assert.equal(thy.length, 12);
  assert.ok(thy.every((trip) => trip.carrier.code === "TK"));
});

test("flights back follow the schedule and never leave at night", () => {
  const back = returnsOn(day(19));
  for (const carrier of compareCarriers({})) {
    const own = back.filter((flight) => flight.carrier.code === carrier.code);
    assert.equal(own.length, carrier.count);
    assert.equal(new Set(own.map((flight) => flight.time)).size, own.length);
    for (const flight of own) {
      assert.ok(flight.time >= "06:00");
      assert.ok(flight.price > carrier.low);
    }
  }
  const pegasus = back
    .filter((flight) => flight.carrier.code === "PC")
    .map((flight) => flight.time);
  // The 06:15 departure lands at 07:30 and turns round in 45 minutes; the
  // last aircraft of the day stays the night.
  assert.ok(pegasus.includes("08:15"));
  assert.ok(pegasus.includes("07:20"));
  assert.ok(!pegasus.includes("01:20"));
});

test("with no date the list opens on the cheapest flight of each airline", () => {
  const flights = cheapestFlights(season);
  const list = airlinesFirst(flights);
  assert.deepEqual(list.slice(0, 4).map(row), [
    ["VF", 12, "07:30", 1490],
    ["XQ", 13, "09:15", 1590],
    ["PC", 14, "10:45", 1690],
    ["TK", 15, "06:50", 2450],
  ]);
  // Nothing is dropped, and the rest keeps its order.
  assert.equal(list.length, flights.length);
  assert.deepEqual(
    list.slice(4),
    flights.filter((flight) => !list.slice(0, 4).includes(flight)),
  );
});
