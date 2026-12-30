import { compareCarriers } from "./airlineSchedule.js";

// Per passenger: the price of each service bought on its own, and what every
// fare package covers for its surcharge over the airline's lowest fare.
const catalog = {
  TK: {
    extras: { seat: 350, bag: 500 },
    packages: [
      { name: "EcoFly", surcharge: 0, kg: 15, seat: false, meal: true },
      { name: "ExtraFly", surcharge: 550, kg: 20, seat: true, meal: true },
      { name: "PrimeFly", surcharge: 980, kg: 25, seat: true, meal: true },
    ],
  },
  PC: {
    extras: { seat: 180, bag: 350, meal: 220 },
    packages: [
      { name: "Eko", surcharge: 0, kg: 15, seat: false, meal: false },
      { name: "Avantaj", surcharge: 370, kg: 20, seat: true, meal: true },
      { name: "Comfort Flex", surcharge: 700, kg: 25, seat: true, meal: true },
    ],
  },
  VF: {
    extras: { seat: 200, bag: 300, meal: 150 },
    packages: [
      { name: "Basic", surcharge: 0, kg: 15, seat: false, meal: false },
      { name: "Ecojet", surcharge: 320, kg: 20, seat: true, meal: false },
      { name: "Flex", surcharge: 640, kg: 25, seat: true, meal: true },
    ],
  },
  XQ: {
    extras: { seat: 260, bag: 400, meal: 300 },
    packages: [
      { name: "SunValue", surcharge: 0, kg: 15, seat: false, meal: false },
      { name: "SunComfort", surcharge: 440, kg: 20, seat: true, meal: true },
      { name: "SunPremium", surcharge: 890, kg: 30, seat: true, meal: true },
    ],
  },
};

// One-stop itineraries sold next to the direct flights, through each
// airline's own hub.
const connections = [
  { code: "VF", via: "Ankara", fare: 2640, duration: 210 },
  { code: "XQ", via: "İzmir", fare: 2890, duration: 230 },
];

// Extra baggage is sold in 5 kg steps on top of the package allowance.
export const bagStep = 5;
export const bagSizes = [15, 20, 25, 30];

const direct = compareCarriers({}).map((carrier) => ({
  ...carrier,
  ...catalog[carrier.code],
  id: carrier.code,
  stops: 0,
  fare: carrier.low,
}));

export const options = [
  ...direct,
  ...connections.map((connection) => ({
    ...direct.find((option) => option.code === connection.code),
    ...connection,
    id: connection.code + "-1",
    stops: 1,
  })),
];

export function quote(option, plan, need) {
  const extraKg = Math.max(0, need.kg - plan.kg);
  const costs = {
    bag: (extraKg / bagStep) * option.extras.bag,
    seat: need.seat && !plan.seat ? option.extras.seat : 0,
    meal: need.meal && !plan.meal ? option.extras.meal : 0,
  };
  const ticket = option.fare + plan.surcharge;
  const added = costs.bag + costs.seat + costs.meal;
  return { ...plan, extraKg, costs, ticket, added, total: ticket + added };
}

// Every flight option with its packages priced for the traveller's needs,
// cheapest total first.
export function compareServices(need) {
  return options
    .map((option) => {
      const plans = option.packages.map((plan) => quote(option, plan, need));
      // The lower package wins a tie.
      const best = plans.reduce((a, b) => (b.total < a.total ? b : a));
      return { ...option, plans, best };
    })
    .sort((a, b) => a.best.total - b.best.total || a.stops - b.stops);
}
