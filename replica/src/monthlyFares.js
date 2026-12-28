// Route snapshot. Each month has weekday and weekend fare bands:
// [lowest fare, day, highest fare, day, carrier with the lowest fare].
// December's forward window starts on 25 December.
const months = [
  // year, month, monthly mean, weekend mean, weekday band, weekend band
  [2026, 6, 3150, 3200, [1890, 9, 5490, 26, "VF"], [2190, 13, 5790, 27, "PC"]],
  [2026, 7, 3050, 3100, [1980, 14, 5520, 31, "XQ"], [2280, 5, 5890, 18, "PC"]],
  [2026, 8, 2950, 3000, [1750, 25, 5650, 28, "PC"], [2140, 23, 5990, 29, "VF"]],
  [2026, 9, 2220, 2800, [1360, 15, 4620, 4, "VF"], [1830, 19, 5390, 6, "XQ"]],
  [2026, 10, 2000, 2900, [1230, 6, 4490, 29, "XQ"], [1720, 10, 5490, 31, "PC"]],
  [2026, 11, 1780, 2700, [1090, 17, 4100, 13, "VF"], [1590, 22, 5120, 8, "VF"]],
  [
    2026,
    12,
    1700,
    1850,
    [1456, 28, 4350, 31, "VF"],
    [1456, 26, 4580, 27, "VF"],
  ],
  [2027, 1, 1660, 2200, [1249, 12, 4190, 1, "PC"], [1570, 10, 4890, 23, "VF"]],
  [2027, 2, 1590, 2100, [1150, 9, 3970, 5, "VF"], [1490, 21, 4750, 13, "PC"]],
  [2027, 3, 1900, 2600, [1420, 16, 4890, 8, "XQ"], [1800, 20, 5650, 7, "VF"]],
  [2027, 4, 2050, 2800, [1350, 13, 4790, 23, "VF"], [1890, 11, 5540, 24, "XQ"]],
  [2027, 5, 2350, 3150, [1580, 11, 5480, 19, "PC"], [2140, 9, 6250, 15, "PC"]],
];

export const airlines = {
  TK: { name: "Türk Hava Yolları", logo: "./media/56-25px-TK.png" },
  PC: { name: "Pegasus", logo: "./media/44-25px-PC.png" },
  XQ: { name: "SunExpress", logo: "./media/54-25px-XQ.png" },
  VF: { name: "AJet", logo: "./media/45-25px-VF.png" },
};
export const airports = {
  IST: "İstanbul (IST)",
  SAW: "Sabiha Gökçen (SAW)",
};

export const initialFilters = { airline: "", airport: "", cabin: "", day: "" };

// Use a fixed mix for comparable monthly means. Five weekday departures
// for every two weekend departures, with separate cabin inventory at IST.
const inventory = [
  { airline: "VF", airport: "SAW", cabin: "Ekonomi", weight: 51, target: 1850 },
  { airline: "PC", airport: "SAW", cabin: "Ekonomi", weight: 64, target: 2100 },
  { airline: "XQ", airport: "SAW", cabin: "Ekonomi", weight: 20, target: 1950 },
  { airline: "TK", airport: "IST", cabin: "Business", weight: 5, target: 4200 },
];
const tkEconomy = {
  airline: "TK",
  airport: "IST",
  cabin: "Ekonomi",
  weight: 60,
};
const totalWeight = inventory.reduce(
  (sum, row) => sum + row.weight,
  tkEconomy.weight,
);
const mean = months.reduce((sum, month) => sum + month[2], 0) / months.length;
const meanLow =
  months.reduce(
    (sum, [, , , , work, end]) => sum + (5 * work[0] + 2 * end[0]) / 7,
    0,
  ) / months.length;

function bandRows(band, average, day) {
  const [low, lowDay, high, highDay, cheapest] = band;
  // Narrow discounts when the average is close to the cheapest ticket.
  // Balance the remaining economy inventory against the monthly total.
  const spread = (average - low) / (mean - meanLow);
  const segments = inventory.map((row) => ({
    ...row,
    price:
      row.cabin === "Business"
        ? row.target + (average - mean) * 0.85
        : average + (row.target - mean) * spread,
  }));
  const subtotal = segments.reduce(
    (sum, row) => sum + row.price * row.weight,
    0,
  );
  segments.push({
    ...tkEconomy,
    price: (totalWeight * average - subtotal) / tkEconomy.weight,
  });

  return segments.map(({ airline, airport, cabin, weight, price }) => {
    const business = cabin === "Business";
    const premium = { VF: 85, PC: 155, XQ: 110, TK: 360 }[airline];
    const minimum = business
      ? price - 720
      : airline === cheapest
        ? low
        : low + Math.min(premium, (price - low) * 0.65);
    const maximum = business
      ? high
      : Math.min(high - 550, price + premium + 1150);
    return {
      airline,
      airport,
      cabin,
      day,
      lowDay,
      highDay,
      weight: weight * (day === "weekday" ? 5 : 2),
      low: Math.round(minimum),
      average: price,
      high: Math.round(maximum),
    };
  });
}

const snapshot = months.map(([year, month, average, weekend, work, end]) => ({
  year,
  month,
  rows: [
    ...bandRows(work, (7 * average - 2 * weekend) / 5, "weekday"),
    ...bandRows(end, weekend, "weekend"),
  ],
}));

export function compareFares(period, filters) {
  const active = Object.entries(filters).filter(([, value]) => value);
  const result = [];
  for (const { year, month, rows } of period === "past"
    ? snapshot.slice(0, 6)
    : snapshot.slice(6)) {
    const matches = rows.filter((row) =>
      active.every(([key, value]) => row[key] === value),
    );
    if (!matches.length) continue;
    const cheapest = matches.reduce((a, b) => (a.low <= b.low ? a : b));
    const highest = matches.reduce((a, b) => (a.high >= b.high ? a : b));
    const total = matches.reduce(
      (sum, row) => sum + row.average * row.weight,
      0,
    );
    const count = matches.reduce((sum, row) => sum + row.weight, 0);
    result.push({
      year,
      month,
      cheapest,
      highest,
      low: cheapest.low,
      average: Math.round(total / count),
      high: highest.high,
    });
  }
  return result;
}
