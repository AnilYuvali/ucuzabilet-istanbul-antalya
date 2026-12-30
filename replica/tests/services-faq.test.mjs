import assert from "node:assert/strict";
import test from "node:test";
import { options } from "../src/farePackages.js";
import { questions } from "../src/servicesFaq.js";

const direct = options.filter((option) => option.stops === 0);
const price = (value) => value.toLocaleString("tr-TR") + " TL";

test("every answer quotes the fares shown in the comparison", () => {
  assert.equal(questions.length, 4);
  for (const { question, answer } of questions)
    for (const { packages, fare } of direct) {
      const at = answer.indexOf(packages[0].name);
      assert.notEqual(at, -1, question);
      assert.equal(answer.slice(at).match(/[\d.]+ TL/)[0], price(fare));
    }
});

test("the catering and baggage answers quote the add-on prices", () => {
  const [baggage, catering] = questions.map(({ answer }) => answer);
  const bags = direct.map(({ extras }) => extras.bag);
  assert.ok(
    baggage.includes(`${Math.min(...bags)}-${price(Math.max(...bags))}`),
  );
  for (const { name, extras } of direct)
    if (extras.meal)
      assert.match(
        catering,
        new RegExp(`${name}'[a-zğü]+ ${price(extras.meal)}`),
      );
});
