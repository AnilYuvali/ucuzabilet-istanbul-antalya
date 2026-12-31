import { carriers, departures } from "./airlineSchedule.js";

export const flightDate = new Date(2026, 11, 31);

// One dated departure per airline replaces a regular slot on this route.
const schedule = {
  PC: { slot: "12:35", time: "13:20", arrival: "14:30", economy: 2350 },
  XQ: { slot: "17:25", time: "16:05", arrival: "17:20", economy: 2490 },
  TK: {
    slot: "18:20",
    time: "18:40",
    arrival: "20:00",
    economy: 3150,
    business: 7900,
  },
  VF: { slot: "15:45", time: "15:45", arrival: "17:10", economy: 2190 },
};

function minutes(clock) {
  const [hours, minutes] = clock.split(":").map(Number);
  return hours * 60 + minutes;
}

export const fastestFlights = carriers.map((carrier) => {
  const flight = schedule[carrier.code];
  return {
    ...flight,
    carrier,
    duration: minutes(flight.arrival) - minutes(flight.time),
  };
});

// Filtering the list must not change the route-wide benchmark.
const shortest = Math.min(...fastestFlights.map((f) => f.duration));

export function compareFlights({ airport, sort = "duration", business }) {
  const flights = fastestFlights
    .filter(({ carrier }) => !airport || carrier.airport === airport)
    .map((flight) => ({
      ...flight,
      price: (business && flight.business) || flight.economy,
      cabin: business && flight.business ? "Business" : "Ekonomi",
    }));
  const lowest = Math.min(...flights.map((f) => f.price));
  return flights
    .sort((a, b) =>
      sort === "time" ? a.time.localeCompare(b.time) : a[sort] - b[sort],
    )
    .map((flight) => ({
      ...flight,
      difference: flight.duration - shortest,
      cheapest: flights.length > 1 && flight.price === lowest,
    }));
}

// Compare the fastest visible flight with the biggest saving, or the
// next shortest flight if the slower options cost at least as much.
export function flightSummary(rows) {
  const [fastest, ...others] = rows.toSorted(
    (a, b) => a.duration - b.duration || a.price - b.price,
  );
  const longer = others.filter((f) => f.duration > fastest.duration);
  const alternative =
    longer
      .filter((f) => f.price < fastest.price)
      .sort((a, b) => a.price - b.price)[0] ?? longer[0];
  return { fastest, alternative };
}

// Keep the airline page and date search in sync with the comparison without
// changing recurring weekday fares or adding a second flight at the same time.
export function datedDepartures(carrier, cabin, date) {
  if (+date !== +flightDate) return departures(carrier, cabin, date.getDay());
  const flight = fastestFlights.find((f) => f.carrier.code === carrier.code);
  const duration = Math.max(carrier.duration, flight.duration);
  return departures({ ...carrier, duration }, cabin, date.getDay()).map(
    (row) =>
      row.time === flight.slot
        ? {
            time: flight.time,
            arrival: flight.arrival,
            duration: flight.duration,
            nextDay: false,
            price: cabin === "Business" ? flight.business : flight.economy,
            quoted: true,
          }
        : { ...row, duration },
  );
}
