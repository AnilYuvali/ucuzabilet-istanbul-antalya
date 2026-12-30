import assert from "node:assert/strict";
import test from "node:test";
import {
  bagSizes,
  compareServices,
  options,
  quote,
} from "../src/farePackages.js";
import { serviceQuestions } from "../src/serviceQuestions.js";

const none = { kg: 15, seat: false, meal: false };
const direct = options.filter((option) => option.stops === 0);
const range = (values) => [Math.min(...values), Math.max(...values)];

test("entry packages and add-on prices match the route copy", () => {
  assert.deepEqual(
    direct.map(({ code, packages: [entry] }) => [
      code,
      entry.name,
      entry.kg,
      entry.seat,
      entry.meal,
    ]),
    [
      ["TK", "EcoFly", 15, false, true],
      ["PC", "Eko", 15, false, false],
      ["VF", "Basic", 15, false, false],
      ["XQ", "SunValue", 15, false, false],
    ],
  );
  const prices = (key) =>
    direct.map((option) => option.extras[key]).filter(Boolean);
  assert.deepEqual(range(prices("seat")), [180, 350]);
  assert.deepEqual(range(prices("bag")), [300, 500]);
  assert.deepEqual(range(prices("meal")), [150, 300]);
  // Catering is never sold separately where every package includes it.
  for (const option of options)
    assert.equal(
      "meal" in option.extras,
      option.packages.some((plan) => !plan.meal),
    );
});

test("ticket prices start from each airline's lowest direct fare", () => {
  assert.deepEqual(
    compareServices(none).map((row) => [
      row.id,
      row.stops,
      row.best.name,
      row.best.total,
    ]),
    [
      ["VF", 0, "Basic", 1490],
      ["XQ", 0, "SunValue", 1590],
      ["PC", 0, "Eko", 1690],
      ["TK", 0, "EcoFly", 2450],
      ["VF-1", 1, "Basic", 2640],
      ["XQ-1", 1, "SunValue", 2890],
    ],
  );
});

test("one extra stays cheapest on the entry package, several favour the next one", () => {
  const single = [
    { ...none, seat: true },
    { ...none, meal: true },
    { ...none, kg: 20 },
  ];
  for (const need of single)
    for (const row of compareServices(need))
      assert.equal(row.best, row.plans[0], `${row.id} ${JSON.stringify(need)}`);
  for (const row of compareServices({ kg: 20, seat: true, meal: false })) {
    assert.equal(row.best, row.plans[1], row.id);
    assert.ok(row.best.total < row.plans[0].total);
    assert.equal(row.best.added, 0);
  }
});

test("every quote adds up and the recommended package is the cheapest", () => {
  for (const kg of bagSizes)
    for (const seat of [false, true])
      for (const meal of [false, true]) {
        const need = { kg, seat, meal };
        const rows = compareServices(need);
        assert.equal(rows.length, options.length);
        rows.forEach((row, index) => {
          for (const plan of row.plans) {
            const { bag, seat: seatCost, meal: mealCost } = plan.costs;
            assert.equal(plan.total, plan.ticket + bag + seatCost + mealCost);
            assert.equal(plan.ticket, row.fare + plan.surcharge);
            assert.equal(bag, (plan.extraKg / 5) * row.extras.bag);
            assert.equal(plan.kg + plan.extraKg >= kg, true);
            assert.equal(seatCost > 0, seat && !plan.seat);
            assert.equal(mealCost > 0, meal && !plan.meal);
            assert.ok(row.best.total <= plan.total);
          }
          assert.deepEqual(
            row.plans.map((plan) => plan.name),
            row.packages.map((plan) => plan.name),
          );
          if (index) assert.ok(rows[index - 1].best.total <= row.best.total);
        });
      }
  const [entry] = direct[0].packages;
  assert.equal(quote(direct[0], entry, none).total, direct[0].fare);
});

test("answers quote the fares and add-on prices of the catalog", () => {
  const answers = serviceQuestions.map(([, answer]) => answer).join(" ");
  const price = (value) => value.toLocaleString("tr-TR") + " TL";
  for (const {
    name,
    fare,
    extras,
    packages: [entry],
  } of direct) {
    const quoted = [
      ...answers.matchAll(
        new RegExp(`${name} ${entry.name}(?: paketinde)? \\(([^)]+)\\)`, "g"),
      ),
    ];
    assert.ok(quoted.length, name);
    for (const [, amount] of quoted) assert.equal(amount, price(fare), name);
    if (extras.meal)
      assert.match(answers, new RegExp(`${name}'t[ae] ${price(extras.meal)}`));
  }
  const bag = direct.map((option) => option.extras.bag);
  assert.ok(answers.includes(`${Math.min(...bag)}-${price(Math.max(...bag))}`));
  assert.ok(answers.includes(`${bagSizes[0]} kg bagaj bilet fiyatına dahil`));
});
