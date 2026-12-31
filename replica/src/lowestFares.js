import { datedDepartures } from "./fastestSchedule.js";
import { carriers, departures } from "./airlineSchedule.js";

const day = (year, month, date) => new Date(year, month - 1, date);
const next = (date) =>
  day(date.getFullYear(), date.getMonth() + 1, date.getDate() + 1);

const byFare = (a, b) =>
  a.price - b.price || a.date - b.date || a.time.localeCompare(b.time);

// Departures the page quotes a fare for, each sold at its airline's lowest
// fare or at the fare given: the lowest of February and March. A time outside
// the weekly schedule is an extra departure on that date.
const quoted = [
  ["VF", day(2027, 1, 12), "07:30"],
  ["VF", day(2027, 1, 12), "21:55"],
  ["XQ", day(2027, 1, 13), "09:15"],
  ["PC", day(2027, 1, 14), "10:45"],
  ["TK", day(2027, 1, 15), "06:50"],
  ["VF", day(2027, 2, 9), "21:55", 1550],
  ["VF", day(2027, 3, 16), "21:55", 1650],
]
  .map(([code, date, time, fare]) => {
    const carrier = carriers.find((c) => c.code === code);
    return { carrier, date, time, price: fare ?? Math.min(...carrier.fares) };
  })
  .sort(byFare);

// Keep the earliest departure when the same lowest fare is offered twice.
export const lowestQuotes = quoted.filter(
  (flight, index) =>
    quoted.findIndex((other) => other.carrier === flight.carrier) === index,
);

// Every other fare sits above the weekly schedule by the demand of its
// period: [first day, premium].
const demand = [
  [day(2026, 12, 25), 620], // New Year
  [day(2027, 1, 4), 300],
  [day(2027, 1, 11), 220],
  [day(2027, 1, 25), 540], // semester break
  [day(2027, 2, 6), 260],
  [day(2027, 4, 1), 360],
  [day(2027, 6, 1), 680], // summer
];

// Outside those sales the cheapest seats start at the regular entry fare.
const entry = 1690;

// The same departure is not priced alike every week.
const drift = (date, code, index) =>
  (((date.getDate() * 7 +
    date.getMonth() * 3 +
    index * 5 +
    code.charCodeAt(0)) *
    37) %
    16) *
  10;

// A seat outside the sales, on a departure of the weekly schedule.
function regular(flight, date, code, index) {
  const [, premium] = demand.findLast(([start]) => date >= start) || demand[0];
  return Math.max(flight.price, entry) + premium + drift(date, code, index);
}

// Each aircraft flies back 45 minutes after it lands in Antalya. One that
// would leave after midnight stays the night and leaves from 06:00 on.
function wayBack(time, duration) {
  const [hours, rest] = time.split(":").map(Number);
  let start = hours * 60 + rest + duration + 45;
  if (start >= 1440) start -= 1080;
  return [Math.floor(start / 60), start % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}

export function flightsOn(date) {
  return carriers.flatMap((carrier) => {
    const sale = new Map(
      quoted
        .filter(
          (flight) => flight.carrier === carrier && +flight.date === +date,
        )
        .map(({ time, price }) => [time, price]),
    );
    const extra = [...sale].filter(([time]) => !carrier.times.includes(time));
    return [
      ...datedDepartures(carrier, "Ekonomi", date).map((flight, index) =>
        flight.quoted
          ? flight
          : {
              ...flight,
              price:
                sale.get(flight.time) ??
                regular(flight, date, carrier.code, index),
            },
      ),
      // Tuesday carries the base fares of the schedule.
      ...departures(
        {
          ...carrier,
          times: extra.map(([time]) => time),
          fares: extra.map(([, fare]) => fare),
        },
        "Ekonomi",
        2,
      ),
    ].map((flight) => ({ ...flight, date, carrier }));
  });
}

// Flights from Antalya back to the airline's İstanbul airport.
export function returnsOn(date) {
  return carriers.flatMap((carrier) => {
    const times = carrier.times.map((time) => wayBack(time, carrier.duration));
    return departures({ ...carrier, times }, "Ekonomi", date.getDay()).map(
      (flight, index) => ({
        ...flight,
        price: regular(flight, date, carrier.code, index + 3),
        date,
        carrier,
      }),
    );
  });
}

// A round trip for every departure of the first day, with the airline's
// cheapest flight back on the second. Cheapest first.
export function roundTrips({ from, to, airline }) {
  const back = returnsOn(to);
  return flightsOn(from)
    .filter(({ carrier }) => !airline || carrier.code === airline)
    .map((out) => {
      const home = back
        .filter((flight) => flight.carrier === out.carrier)
        .reduce((best, flight) => (flight.price < best.price ? flight : best));
      return {
        carrier: out.carrier,
        legs: [out, home],
        price: out.price + home.price,
      };
    })
    .sort(
      (a, b) =>
        a.price - b.price || a.legs[0].time.localeCompare(b.legs[0].time),
    );
}

// Departures between two days, cheapest first.
export function cheapestFlights({ from, to = from, airline }) {
  const flights = [];
  for (let date = from; date <= to; date = next(date))
    for (const flight of flightsOn(date))
      if (!airline || flight.carrier.code === airline) flights.push(flight);
  return flights.sort(byFare);
}

// Each airline's cheapest flight first, then the others in their order.
export function airlinesFirst(flights) {
  const lead = new Map();
  for (const flight of flights)
    if (!lead.has(flight.carrier)) lead.set(flight.carrier, flight);
  const first = [...lead.values()];
  return [...first, ...flights.filter((flight) => !first.includes(flight))];
}
