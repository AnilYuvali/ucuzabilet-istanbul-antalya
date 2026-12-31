// December 2026 route snapshot. Distances are the comparison's reference distances.
// City fares: https://www.antalyakart.com.tr/Page/Faqs
// Routes: https://ulasim.antalya.bel.tr/Home/TarifeListesi and https://www.varda.tr/tr/guides/kemer
// Regional fares: https://www.antalyatourmap.com/blog/antalya-otogari-rehberi-ulasim-terminaller-ve-ilce-seferleri
const cityFare = 42;

function destination({ to, place, km, onwardFare = 0, tram, bus, taxi }) {
  const fare = cityFare + onwardFare;
  return {
    to,
    place,
    km,
    rail: {
      mode: "rail",
      label: "Tramvay",
      cost: fare,
      direct: false,
      ...tram,
    },
    bus: { mode: "bus", label: "Otobüs", cost: fare, direct: false, ...bus },
    taxi: {
      mode: "taxi",
      label: "Taksi",
      direct: true,
      // Antalya's daytime opening charge plus the per-kilometre rate, excluding waiting.
      cost: 40 + 50 * km,
      ...taxi,
    },
    fareNote: onwardFare
      ? "Toplu taşıma ücretlerine şehir içi biniş ve ilçe bağlantıları dahildir."
      : tram.direct
        ? "Toplu taşıma ücretleri tam Antalyakart tarifesine göredir."
        : "Tramvaydan otobüse geçişte Antalyakart’ın ilk bir saat içindeki ücretsiz aktarması esas alınır.",
  };
}

export const destinations = {
  "Şehir merkezi": destination({
    to: "Şehir merkezine",
    km: 10,
    place: "Saat Kulesi, Kalekapısı, Antalya",
    tram: {
      minutes: 35,
      direct: true,
      directions:
        "Fatih yönündeki T1A’ya binip İsmetpaşa’da inin. Kaleiçi girişindeki Saat Kulesi’ne yürüyün.",
    },
    bus: {
      minutes: 50,
      direct: true,
      directions:
        "Otogar yönündeki 600’e binin. Yener Ulusoy Bulvarı 1’de inip Kapalı Yol üzerinden Saat Kulesi’ne yürüyün.",
    },
    taxi: {
      minutes: 20,
      directions:
        "Gelen yolcu çıkışındaki taksiye binin. Kaleiçi’nin yaya bölgesine girmek için Kalekapısı’nda inin.",
    },
  }),
  Lara: destination({
    to: "Lara’ya",
    km: 15,
    place: "TerraCity, Lara, Antalya",
    tram: {
      minutes: 65,
      directions:
        "T1A ile Meydan’da inin. Meydan Depolama’dan havalimanı yönündeki 800’e geçip TerraCity 2’de inin.",
    },
    bus: {
      minutes: 35,
      direct: true,
      directions:
        "Meydan yönündeki 800’e binin. Düden Parkı’nı geçtikten sonra Lara’daki TerraCity 1 durağında inin.",
    },
    taxi: {
      minutes: 25,
      directions:
        "Terminal çıkışında taksiye binin. Lara’da Tekelioğlu Caddesi üzerindeki TerraCity girişinde inmek istediğinizi söyleyin.",
    },
  }),
  Konyaaltı: destination({
    to: "Konyaaltı’na",
    km: 22,
    place: "Konyaaltı Belediyesi, Atatürk Bulvarı, Antalya",
    tram: {
      minutes: 70,
      directions:
        "T1A ile İsmetpaşa’da inin. Hüsnü Karakaş Caddesi’nden Sarısu yönündeki KL08’e binip Konyaaltı Belediyesi 2’de inin.",
    },
    bus: {
      minutes: 50,
      direct: true,
      directions:
        "Sarısu yönündeki 400’e binin. Lunapark’ı geçtikten sonra Atatürk Bulvarı’ndaki Konyaaltı Belediyesi 2 durağında inin.",
    },
    taxi: {
      minutes: 35,
      directions:
        "Havalimanı taksi durağından Konyaaltı’na gidin. Atatürk Bulvarı’ndaki belediye binasının önünde inin.",
    },
  }),
  Belek: destination({
    to: "Belek’e",
    km: 30,
    place: "Turizm Caddesi, Belek, Serik, Antalya",
    // https://moosetrip.com/blog/belek-taxi/
    onwardFare: 145,
    tram: {
      minutes: 95,
      directions:
        "T1A ile Meydan’a gidin. Meydan Depolama Serik durağından Boğazkent yönündeki BA22’ye binip Belek Turizm Caddesi 5’te inin.",
    },
    bus: {
      minutes: 135,
      directions:
        "800 ile Meydan Depolama’ya gidin. Serik peronundan BA22’ye geçin ve Kadriye’den sonra Belek Turizm Caddesi 5’te inin.",
    },
    taxi: {
      minutes: 35,
      directions:
        "Gelen yolcu çıkışından taksiyle Belek merkeze gidin. Turizm Caddesi’nde inecekseniz sürücüye Belek’i belirtin, Kadriye’de inmeyin.",
    },
  }),
  Kemer: destination({
    to: "Kemer’e",
    km: 58,
    place: "Yalı Caddesi, Kemer, Antalya",
    onwardFare: 170,
    tram: {
      minutes: 150,
      directions:
        "T1A ile Otogar’da inin. İlçeler Terminali’nden KA07’ye binin. Kemer Marina için son durağı beklemeden Yalı Caddesi 1’de inin.",
    },
    bus: {
      minutes: 125,
      directions:
        "400 ile Konyaaltı Belediyesi 2’ye gidin. Aynı duraktan Kemer yönündeki KA07’ye binip Göynük’ten sonra Kemer Yalı Caddesi 1’de inin.",
    },
    taxi: {
      minutes: 70,
      directions:
        "Havalimanı taksisiyle D400 üzerinden Beldibi ve Göynük’ü geçin. Kemer merkezde marina yakınındaki Yalı Caddesi’nde inin.",
    },
  }),
  Side: destination({
    to: "Side’ye",
    km: 65,
    place: "Side Otogarı, Manavgat, Antalya",
    // The Manavgat–Side dolmuş is a separate leg. https://manavgat360.org/en/places/side/
    onwardFare: 295 + 60,
    tram: {
      minutes: 130,
      directions:
        "T1A ile Cırnık’ta inin. Serik Caddesi 1’den MAN47 ile Manavgat merkeze gidin. Doğu Garajı’ndan Side dolmuşuna geçin.",
    },
    bus: {
      minutes: 190,
      directions:
        "600 ile Antalya Otogarı’na gidin. İlçe peronundan MAN47’ye binin. Manavgat’ta Doğu Garajı’ndan dolmuşla Side Otogarı’na geçin.",
    },
    taxi: {
      minutes: 75,
      directions:
        "Taksiyle D400’den Manavgat yönüne gidin. Side sapağından merkeze dönüp antik kentin girişine yakın Side Otogarı’nda inin.",
    },
  }),
  Alanya: destination({
    to: "Alanya’ya",
    km: 125,
    place: "Alanya Otogarı, Antalya",
    onwardFare: 410,
    tram: {
      minutes: 165,
      directions:
        "Fatih yönündeki T1A’dan Cırnık’ta inin. Serik Caddesi 1 durağından Alanya yönündeki AA01’e binip Alanya Otogarı’nda inin.",
    },
    bus: {
      minutes: 215,
      directions:
        "600 ile Antalya Otogarı’na gidin. İlçeler Terminali’nden AA01’e binin. Avsallar ve Konaklı’dan sonra Alanya Otogarı’nda inin.",
    },
    taxi: {
      minutes: 140,
      directions:
        "Terminalden taksiyle D400 üzerinden Manavgat ve Alanya yönüne gidin. Kleopatra Plajı yakınındaki Alanya Otogarı’nda inin.",
    },
  }),
  Kaş: destination({
    to: "Kaş’a",
    km: 190,
    place: "Kaş Askerlik Şubesi, Andifli, Kaş, Antalya",
    onwardFare: 485,
    tram: {
      minutes: 315,
      directions:
        "T1A ile Otogar’da inip İlçeler Terminali’ne yürüyün. Batı Antalya’nın sahil yolundan Kaş Askerlik Şubesi’ne giden seferine binin.",
    },
    bus: {
      minutes: 320,
      directions:
        "600 ile Otogar İçi durağına gidin. İlçe peronlarından Kumluca, Finike ve Demre üzerinden Kaş merkeze giden otobüse binin. Askerlik Şubesi’nde inin.",
    },
    taxi: {
      minutes: 210,
      directions:
        "Havalimanı taksi durağında Kaş merkez için ücreti teyit edin. Sahil yoluyla Demre üzerinden Andifli’deki Askerlik Şubesi’ne gidin.",
    },
  }),
};

export const arrivalOptions = Object.fromEntries(
  Object.keys(destinations).map((name) => [name, name]),
);
