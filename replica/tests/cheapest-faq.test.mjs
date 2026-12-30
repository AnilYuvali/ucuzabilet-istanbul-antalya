import assert from "node:assert/strict";
import test from "node:test";
import { questions } from "../src/cheapestFaq.js";
import { options } from "../src/farePackages.js";
import { cheapestFlights } from "../src/lowestFares.js";

const price = (value) => value.toLocaleString("tr-TR") + " TL";
const [direct, connecting, months, seasons, economy] = questions.map(
  (q) => q.answer,
);

test("the cheapest direct flight in the answer leads the list", () => {
  const [flight] = cheapestFlights({
    from: new Date(2026, 11, 31),
    to: new Date(2027, 5, 30),
  });
  assert.equal(+flight.date, +new Date(2027, 0, 12));
  for (const part of [flight.carrier.name, flight.time, flight.arrival])
    assert.ok(direct.includes(part), part);
  assert.ok(direct.includes(price(flight.price)));
});

test("the cheapest connection matches the services comparison", () => {
  const best = options
    .filter((option) => option.stops)
    .reduce((a, b) => (b.fare < a.fare ? b : a));
  assert.ok(connecting.includes(best.name));
  assert.ok(connecting.includes(best.via));
  assert.ok(connecting.includes(price(best.fare)));
  const [from, to] = connecting
    .match(/\d\d:\d\d/g)
    .map((time) => time.split(":"))
    .map(([hours, minutes]) => hours * 60 + +minutes);
  assert.equal(to - from, best.duration);
});

test("each month starts from the fare in the answer", () => {
  const quoted = months.match(/[\d.]+ TL/g);
  assert.deepEqual(
    quoted,
    [0, 1, 2].map((month) =>
      price(
        cheapestFlights({
          from: new Date(2027, month, 1),
          to: new Date(2027, month + 1, 0),
        })[0].price,
      ),
    ),
  );
});

test("winter and spring start from the lowest fare of their months", () => {
  const low = (from, to) => price(cheapestFlights({ from, to })[0].price);
  const [winter, spring] = seasons.match(/[\d.]+ TL/g);
  assert.equal(winter, low(new Date(2026, 11, 31), new Date(2027, 1, 28)));
  assert.equal(spring, low(new Date(2027, 2, 1), new Date(2027, 4, 31)));
});

test("the economy answer quotes every airline's entry package", () => {
  for (const { packages, fare, stops } of options)
    if (!stops) {
      assert.ok(economy.includes(packages[0].name));
      assert.ok(economy.includes(price(fare)));
    }
});
