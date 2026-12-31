import { destinations } from "./antalyaRoutes.js";
import { lowestQuotes } from "./lowestFares.js";

// Full adult fares before transfer discounts. Rail and shuttle times include connections.
const metro = 46.2;
const m11 = 47.89;
const shortMarmaray = 37.4;
const metrobus = 68.59;
const ferry = 65.21;
const toIST = "Gayrettepe’de M11’e geçip İstanbul Havalimanı durağında inin.";
const fromYenikapi = "Yenikapı’da Hacıosman yönündeki M2’ye binin. " + toIST;
const toSAW =
  "Ayrılık Çeşmesi’nde M4’e aktarma yapın ve Sabiha Gökçen Havalimanı’nda inin.";
const pendikBus =
  "Pendik YHT durağından MR60 ile Sabiha Gökçen Havalimanı’na gidin.";
const havabus =
  "Kadıköy Rıhtım’daki İETT peronlarından Sabiha Gökçen yönündeki Havabüs’e binin.";
const zincirlikuyu =
  "Zincirlikuyu’da Gayrettepe metro bağlantısını takip edin. " + toIST;
const acrossBridge =
  "Beylikdüzü Son Durak’tan metrobüsle Zincirlikuyu’ya gidin. Söğütlüçeşme yönüne aktarma yapıp Uzunçayır’da inin. ";

function rail(minutes, cost, directions, direct = false) {
  return { mode: "rail", label: "Metro", minutes, cost, directions, direct };
}

function bus(label, minutes, cost, directions, direct = true) {
  return { mode: "bus", label, minutes, cost, directions, direct };
}

// Each district has one specific starting landmark for both airport comparisons.
export const startingPoints = {
  Taksim: {
    side: "Avrupa",
    from: "Taksim’den",
    place: "Taksim Meydanı, İstanbul",
    IST: {
      km: 40,
      taxiMinutes: 40,
      rail: rail(
        55,
        metro + m11,
        "Taksim’den Hacıosman yönündeki M2’ye binin. " + toIST,
      ),
      bus: bus(
        "Havaist",
        90,
        470,
        "Abdülhak Hamit Caddesi’nde Point Hotel önünden İstanbul Havalimanı yönündeki HVL-9’a binin.",
      ),
    },
    SAW: {
      km: 44,
      taxiMinutes: 55,
      rail: rail(
        85,
        2 * metro + shortMarmaray,
        "Taksim’den M2 ile Yenikapı’ya gidin. Gebze yönündeki Marmaray’a binin. " +
          toSAW,
      ),
      bus: bus(
        "Havabüs",
        90,
        485,
        "Cumhuriyet Caddesi’nde Gezi Parkı metro çıkışından Sabiha Gökçen yönündeki Havabüs’e binin.",
      ),
    },
  },
  Beşiktaş: {
    side: "Avrupa",
    from: "Beşiktaş’tan",
    place: "Beşiktaş Meydanı, İstanbul",
    IST: {
      km: 39,
      taxiMinutes: 45,
      rail: rail(
        65,
        metro + m11,
        "Beşiktaş Peronlar’dan 30A otobüsüyle Zincirlikuyu Metrobüs durağına gidin. " +
          zincirlikuyu,
      ),
      bus: bus(
        "Havaist",
        75,
        470,
        "Barbaros Bulvarı’ndaki Beşiktaş Meydan durağından İstanbul Havalimanı yönündeki HVL-9’a binin. Taksim’den Beşiktaş üzerinden gelen seferi seçin.",
      ),
    },
    SAW: {
      km: 38,
      taxiMinutes: 50,
      rail: rail(
        90,
        ferry + metro,
        "Beşiktaş İskelesi’nden Kadıköy vapuruna binin. Rıhtımdaki M4 istasyonuna yürüyün ve Sabiha Gökçen Havalimanı yönünde son durağa kadar gidin.",
      ),
      bus: bus(
        "Havabüs",
        100,
        ferry + 300,
        "Beşiktaş İskelesi’nden vapurla Kadıköy’e geçin. " + havabus,
        false,
      ),
    },
  },
  Fatih: {
    side: "Avrupa",
    from: "Fatih’ten",
    place: "Sirkeci Marmaray İstasyonu, Fatih, İstanbul",
    IST: {
      km: 43,
      taxiMinutes: 50,
      rail: rail(
        75,
        shortMarmaray + metro + m11,
        "Sirkeci’den Halkalı yönündeki Marmaray’a binin. " + fromYenikapi,
      ),
      bus: bus(
        "Havaist",
        100,
        420,
        "Sirkeci’de sahildeki Kadıköy İskele durağına yürüyün. İstanbul Havalimanı yönündeki HVL-13’e binin.",
      ),
    },
    SAW: {
      km: 45,
      taxiMinutes: 55,
      rail: rail(
        70,
        shortMarmaray + metro,
        "Sirkeci’den Gebze yönündeki Marmaray’a binip Üsküdar’ı geçin. " +
          toSAW,
      ),
      bus: bus(
        "MR60",
        110,
        55.11 + metro,
        "Sirkeci’den Gebze yönündeki Marmaray ile Pendik’e gidin. " + pendikBus,
        false,
      ),
    },
  },
  Bakırköy: {
    side: "Avrupa",
    from: "Bakırköy’den",
    place: "Bakırköy Özgürlük Meydanı, İstanbul",
    IST: {
      km: 46,
      taxiMinutes: 50,
      rail: rail(
        85,
        shortMarmaray + metro + m11,
        "Bakırköy Marmaray istasyonundan Gebze yönüne binin. " + fromYenikapi,
      ),
      bus: bus(
        "Havaist",
        95,
        420,
        "Özgürlük Meydanı’ndan sahile yürüyün. Bakırköy İDO İskelesi çıkışındaki İETT durağından İstanbul Havalimanı yönündeki HVL-4’e binin.",
      ),
    },
    SAW: {
      km: 56,
      taxiMinutes: 70,
      rail: rail(
        90,
        47.74 + metro,
        "Bakırköy’den Gebze yönündeki Marmaray ile Anadolu Yakası’na geçin. " +
          toSAW,
      ),
      bus: bus(
        "MR60",
        130,
        63.56 + metro,
        "Bakırköy’den Gebze yönündeki Marmaray ile Pendik’e gidin. " +
          pendikBus,
        false,
      ),
    },
  },
  Beylikdüzü: {
    side: "Avrupa",
    from: "Beylikdüzü’nden",
    place: "Beylikdüzü Son Durak, TÜYAP, İstanbul",
    IST: {
      km: 52,
      taxiMinutes: 55,
      rail: rail(
        135,
        metrobus + m11,
        "Beylikdüzü Son Durak’tan Zincirlikuyu yönündeki metrobüse binin. " +
          zincirlikuyu,
      ),
      bus: bus(
        "Havaist",
        75,
        460,
        "TÜYAP Fuar Merkezi önündeki İETT durağına gidin. Büyükçekmece yönündeki duraktan İstanbul Havalimanı’na giden HVL-2’ye binin.",
      ),
    },
    SAW: {
      km: 83,
      taxiMinutes: 100,
      rail: rail(
        165,
        metrobus + metro,
        acrossBridge +
          "Ünalan istasyonuna yürüyün ve M4 ile Sabiha Gökçen Havalimanı’na gidin.",
      ),
      bus: bus(
        "E-10",
        195,
        metrobus + 2 * metro,
        acrossBridge +
          "Uzunçayır Metrobüs durağından Sabiha Gökçen Havalimanı yönündeki E-10’a binin.",
        false,
      ),
    },
  },
  Üsküdar: {
    side: "Anadolu",
    from: "Üsküdar’dan",
    place: "Üsküdar Meydanı, İstanbul",
    IST: {
      km: 46,
      taxiMinutes: 55,
      rail: rail(
        80,
        shortMarmaray + metro + m11,
        "Üsküdar’dan Halkalı yönündeki Marmaray ile Avrupa Yakası’na geçin. " +
          fromYenikapi,
      ),
      bus: bus(
        "Havaist",
        100,
        470 + 51.81,
        "Üsküdar İskelesi’nden deniz motoruyla Beşiktaş’a geçin. Barbaros Bulvarı’ndaki Beşiktaş Meydan durağından İstanbul Havalimanı yönündeki HVL-9’a binin.",
        false,
      ),
    },
    SAW: {
      km: 36,
      taxiMinutes: 45,
      rail: rail(
        65,
        shortMarmaray + metro,
        "Üsküdar’dan Gebze yönündeki Marmaray ile bir durak gidin. " + toSAW,
      ),
      bus: bus(
        "MR60",
        105,
        55.11 + metro,
        "Üsküdar’dan Gebze yönündeki Marmaray ile Pendik’e gidin. " + pendikBus,
        false,
      ),
    },
  },
  Kadıköy: {
    side: "Anadolu",
    from: "Kadıköy’den",
    place: "Kadıköy Rıhtım, İstanbul",
    IST: {
      km: 55,
      taxiMinutes: 65,
      rail: rail(
        95,
        2 * metro + shortMarmaray + m11,
        "Kadıköy’den M4 ile bir durak gidin. Ayrılık Çeşmesi’nde Halkalı yönündeki Marmaray’a binin. " +
          fromYenikapi,
      ),
      bus: bus(
        "Havaist",
        120,
        515,
        "Kadıköy Rıhtım’da Haydarpaşa tarafındaki İETT peronlarına yürüyün. Havalimanı araçlarının kalktığı yerden İstanbul Havalimanı yönündeki HVL-6’ya binin.",
      ),
    },
    SAW: {
      km: 32,
      taxiMinutes: 35,
      rail: rail(
        52,
        metro,
        "Kadıköy’den M4 metrosuna binin. Aktarma yapmadan son durak olan Sabiha Gökçen Havalimanı’nda inin.",
        true,
      ),
      bus: bus("Havabüs", 60, 300, havabus),
    },
  },
  Ataşehir: {
    side: "Anadolu",
    from: "Ataşehir’den",
    place: "Yenisahra Metro İstasyonu, Ataşehir, İstanbul",
    IST: {
      km: 56,
      taxiMinutes: 65,
      rail: rail(
        105,
        2 * metro + shortMarmaray + m11,
        "Yenisahra’dan Kadıköy yönündeki M4’e binin. Ayrılık Çeşmesi’nde Halkalı yönündeki Marmaray’a geçin. " +
          fromYenikapi,
      ),
      bus: bus(
        "Havaist",
        95,
        515,
        "E-5 yan yolundaki Yenisahra İETT durağında bekleyin. Kadıköy’den İstanbul Havalimanı’na giden HVL-6’ya binin.",
      ),
    },
    SAW: {
      km: 27,
      taxiMinutes: 30,
      rail: rail(
        40,
        metro,
        "Yenisahra’dan Sabiha Gökçen Havalimanı yönündeki M4’e binin ve son durakta inin.",
        true,
      ),
      bus: bus(
        "Havabüs",
        45,
        300,
        "Yenisahra metro istasyonu yanındaki durakta bekleyin. Kadıköy’den Sabiha Gökçen’e giden Havabüs’e binin.",
      ),
    },
  },
  Pendik: {
    side: "Anadolu",
    from: "Pendik’ten",
    place: "Tavşantepe Metro İstasyonu, Pendik, İstanbul",
    IST: {
      km: 78,
      taxiMinutes: 85,
      rail: rail(
        130,
        2 * metro + shortMarmaray + m11,
        "Tavşantepe’den Kadıköy yönündeki M4 ile Ayrılık Çeşmesi’ne gidin. Halkalı yönündeki Marmaray’a geçin. " +
          fromYenikapi,
      ),
      bus: bus(
        "Havaist",
        140,
        metro + 515,
        "Tavşantepe’den Kadıköy yönündeki M4 ile Yenisahra’ya gidin. E-5 yan yolundaki Yenisahra İETT durağından İstanbul Havalimanı yönündeki HVL-6’ya binin.",
        false,
      ),
    },
    SAW: {
      km: 9,
      taxiMinutes: 15,
      rail: rail(
        12,
        metro,
        "Tavşantepe’den Sabiha Gökçen Havalimanı yönünde M4’e binin. Kurtköy’den sonraki son durakta inin.",
        true,
      ),
      bus: bus(
        "MR60",
        35,
        metro,
        "Tavşantepe Metro durağında havalimanı yönündeki MR60’a binin. Sabiha Gökçen Havalimanı’nda inin.",
      ),
    },
  },
};

export const startOptions = Object.fromEntries(
  Object.keys(startingPoints).map((name) => [name, name]),
);

const airports = [
  { code: "IST", name: "İstanbul Havalimanı" },
  { code: "SAW", name: "Sabiha Gökçen Havalimanı" },
  { code: "AYT", name: "Antalya Havalimanı" },
];

// AYT receives both sets of departures. Use the same economy fares as the airline board.
export const airportRoutes = airports.map((airport) => {
  const arrival = airport.code === "AYT";
  const flights = lowestQuotes.filter(
    ({ carrier }) => arrival || carrier.airport === airport.code,
  );
  return { ...airport, arrival, flights };
});

export function groundRoute(airport, start, end = "Şehir merkezi") {
  const { name, arrival, code } = airport;
  const point = startingPoints[start];
  const route = arrival ? destinations[end] : point[code];
  const origin = arrival ? name : point.place;
  const destination = arrival ? route.place : name;
  const params = new URLSearchParams({ api: "1", origin, destination });
  const taxi = arrival
    ? route.taxi
    : {
        mode: "taxi",
        label: "Taksi",
        minutes: route.taxiMinutes,
        cost: Math.round(71.94 + 47.92 * route.km),
        directions:
          "İç hatlar giden yolcu girişinde inin. Bekleme ve ücretli yol geçişleri taksimetre tutarına eklenebilir.",
        direct: true,
      };
  return {
    label: arrival ? route.to : point.from,
    origin,
    destination,
    km: route.km,
    map: "https://www.google.com/maps/dir/?" + params,
    options: [route.rail, route.bus, taxi],
    fareNote: arrival
      ? route.fareNote
      : "Toplu taşıma ücretleri aktarma indirimi uygulanmadan hesaplanır.",
  };
}
