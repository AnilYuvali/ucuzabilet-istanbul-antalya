import assert from "node:assert/strict";
import test from "node:test";
import {
  airportRoutes,
  groundRoute,
  startingPoints,
  startOptions,
} from "../src/airportRoutes.js";
import { arrivalOptions, destinations } from "../src/antalyaRoutes.js";
import { cheapestFlights } from "../src/lowestFares.js";

const [ist, saw, ayt] = airportRoutes;

test("the airport cards agree with the quoted direct economy flights", () => {
  const flights = cheapestFlights({
    from: new Date(2027, 0, 12),
    to: new Date(2027, 0, 15),
  });
  for (const airport of airportRoutes) {
    const best = flights.find(
      ({ carrier }) => airport.arrival || carrier.airport === airport.code,
    );
    assert.equal(airport.flights[0].price, best.price);
    assert.equal(airport.flights[0].carrier, best.carrier);
    assert.deepEqual(airport.flights[0].date, best.date);
    assert.equal(airport.flights[0].time, best.time);
  }
  assert.deepEqual(
    airportRoutes.map(({ code, flights }) => [
      code,
      flights.map(({ carrier }) => carrier.code),
    ]),
    [
      ["IST", ["TK"]],
      ["SAW", ["VF", "XQ", "PC"]],
      ["AYT", ["VF", "XQ", "PC", "TK"]],
    ],
  );
});

test("the picker lists all nine districts in shore order", () => {
  assert.deepEqual(Object.values(startOptions), [
    "Taksim",
    "Beşiktaş",
    "Fatih",
    "Bakırköy",
    "Beylikdüzü",
    "Üsküdar",
    "Kadıköy",
    "Ataşehir",
    "Pendik",
  ]);
  assert.deepEqual(
    Object.values(startingPoints).map((point) => point.side),
    [...Array(5).fill("Avrupa"), ...Array(4).fill("Anadolu")],
  );
});

test("each departure has matching directions, a real boarding point and three transport modes", () => {
  for (const start of Object.keys(startOptions)) {
    const istRoute = groundRoute(ist, start);
    const sawRoute = groundRoute(saw, start);
    assert.equal(istRoute.origin, sawRoute.origin);
    assert.match(istRoute.options[0].directions, /M11/);
    assert.match(sawRoute.options[0].directions, /M4/);
    for (const route of [istRoute, sawRoute]) {
      assert.ok(route.label.startsWith(start + "’"));
      assert.deepEqual(
        route.options.map((o) => o.mode),
        ["rail", "bus", "taxi"],
      );
      for (const opt of route.options) {
        assert.ok(opt.cost > 0 && opt.minutes > 0);
        assert.ok(opt.directions.length > 0 && opt.label.length > 0);
        assert.equal(typeof opt.direct, "boolean");
      }
    }
  }
});

test("changing the starting point updates both departures and leaves Antalya unchanged", () => {
  for (const airport of [ist, saw]) {
    const taksim = groundRoute(airport, "Taksim");
    const kadikoy = groundRoute(airport, "Kadıköy");
    assert.notDeepEqual(taksim.options, kadikoy.options);
    assert.notEqual(taksim.km, kadikoy.km);
    for (const [start, point] of Object.entries(startingPoints)) {
      const { map } = groundRoute(airport, start);
      const params = new URL(map).searchParams;
      assert.equal(params.get("origin"), point.place);
      assert.equal(params.get("destination"), airport.name);
    }
  }
  const arrival = groundRoute(ayt, "Taksim");
  assert.deepEqual(arrival, groundRoute(ayt, "Kadıköy"));
  assert.equal(arrival.km, 10);
  assert.equal(new URL(arrival.map).searchParams.get("origin"), ayt.name);
});

const arrivalCases = [
  ["Şehir merkezi", 10, "İsmetpaşa", "600", true, true],
  ["Lara", 15, "800", "800", false, true],
  ["Konyaaltı", 22, "KL08", "400", false, true],
  ["Belek", 30, "BA22", "BA22", false, false],
  ["Kemer", 58, "KA07", "KA07", false, false],
  ["Side", 65, "MAN47", "MAN47", false, false],
  ["Alanya", 125, "AA01", "AA01", false, false],
  ["Kaş", 190, "Batı Antalya", "600", false, false],
];

test("all eight Antalya destinations have distinct directions, map targets and matching distances", () => {
  assert.deepEqual(
    Object.values(arrivalOptions),
    arrivalCases.map(([end]) => end),
  );
  const descriptions = new Set();
  const maps = new Set();
  for (const [
    end,
    km,
    viaTram,
    viaBus,
    tramDirect,
    busDirect,
  ] of arrivalCases) {
    const route = groundRoute(ayt, "Taksim", end);
    assert.equal(route.km, km);
    assert.equal(route.km, destinations[end].km);
    const params = new URL(route.map).searchParams;
    assert.equal(params.get("origin"), ayt.name);
    assert.equal(params.get("destination"), destinations[end].place);
    maps.add(route.map);
    const [tram, bus, taxi] = route.options;
    assert.deepEqual(
      route.options.map((o) => o.label),
      ["Tramvay", "Otobüs", "Taksi"],
    );
    assert.ok(
      tram.directions.includes("T1A") && tram.directions.includes(viaTram),
    );
    assert.ok(bus.directions.includes(viaBus));
    assert.deepEqual(
      [tram.direct, bus.direct, taxi.direct],
      [tramDirect, busDirect, true],
    );
    for (const entry of route.options) {
      assert.ok(entry.minutes > 0 && entry.cost > 0);
      descriptions.add(entry.directions);
    }
  }
  assert.equal(maps.size, 8);
  assert.equal(descriptions.size, 24);
});

test("the two selectors stay independent in all 72 combinations", () => {
  for (const start of Object.keys(startOptions)) {
    for (const end of Object.keys(arrivalOptions)) {
      assert.deepEqual(
        groundRoute(ayt, start, end),
        groundRoute(ayt, "Taksim", end),
      );
      for (const airport of [ist, saw]) {
        assert.deepEqual(
          groundRoute(airport, start, end),
          groundRoute(airport, start),
        );
      }
    }
  }
});
