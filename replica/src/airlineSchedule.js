import { airlines, airports } from "./monthlyFares.js";

// Local departures and Tuesday economy fares in route order.
const schedules = {
  TK: {
    airport: "IST",
    duration: 80,
    business: 400,
    times: [
      "07:05",
      "08:10",
      "09:30",
      "10:45",
      "12:20",
      "13:50",
      "15:30",
      "17:05",
      "18:20",
      "19:35",
      "21:10",
      "22:45",
    ],
    fares: [
      2450, 2750, 2800, 2500, 2650, 2800, 2950, 2600, 2850, 2950, 2500, 2600,
    ],
  },
  PC: {
    airport: "SAW",
    duration: 75,
    times: [
      "06:15",
      "07:35",
      "09:05",
      "10:50",
      "12:35",
      "14:15",
      "16:10",
      "18:35",
      "20:20",
      "23:20",
    ],
    fares: [1890, 2150, 1980, 2040, 1690, 1820, 2150, 2090, 1950, 1740],
  },
  VF: {
    airport: "SAW",
    duration: 80,
    times: [
      "06:50",
      "08:25",
      "10:30",
      "12:50",
      "15:45",
      "17:40",
      "19:50",
      "21:55",
    ],
    fares: [2150, 1990, 2190, 2390, 2050, 2090, 2050, 1490],
  },
  XQ: {
    airport: "SAW",
    duration: 76,
    times: ["08:10", "09:20", "13:40", "17:25", "20:40"],
    fares: [1590, 1790, 2590, 2740, 2290],
  },
};

// Weekday shifts sum to zero, so the weekly averages stay stable.
const shift = [50, -30, 0, -50, -30, 90, -30];
// Redistribute the lowest and highest fares without changing the daily total.
const spread = [90, 30, 0, 40, 60, 120, 70];
export const carriers = Object.entries(schedules).map(([code, schedule]) => ({
  ...airlines[code],
  ...schedule,
  code,
  origin: airports[schedule.airport],
  cabins: schedule.business ? ["Ekonomi", "Business"] : ["Ekonomi"],
}));

export function departures(carrier, cabin, day) {
  const { times, fares, duration, business } = carrier;
  const lowest = fares.indexOf(Math.min(...fares));
  const highest = fares.indexOf(Math.max(...fares));
  return times.map((time, index) => {
    const [hour, minute] = time.split(":").map(Number);
    const end = hour * 60 + minute + duration;
    const arrival = [Math.floor(end / 60) % 24, end % 60]
      .map((n) => String(n).padStart(2, "0"))
      .join(":");
    const fare =
      fares[index] +
      (index === lowest ? spread[day] : shift[day]) -
      (index === highest ? spread[day] : 0);
    return {
      time,
      arrival,
      nextDay: end >= 1440,
      price: fare + (cabin === "Business" ? business : 0),
    };
  });
}

export function compareCarriers({ airport, cabin, day, sort }) {
  return carriers
    .filter(
      (c) =>
        (!airport || airport === c.airport) &&
        (!cabin || c.cabins.includes(cabin)),
    )
    .map((c) => {
      const cabins = cabin ? [cabin] : c.cabins;
      const days = day == null ? shift.map((_, i) => i) : [day];
      const prices = days.flatMap((d) =>
        cabins.flatMap((s) => departures(c, s, d).map((f) => f.price)),
      );
      return {
        ...c,
        cabins,
        count: c.times.length,
        low: Math.min(...prices),
        average: Math.round(prices.reduce((a, b) => a + b, 0) / prices.length),
      };
    })
    .sort((a, b) =>
      sort === "price" ? a.average - b.average : b.count - a.count,
    );
}
