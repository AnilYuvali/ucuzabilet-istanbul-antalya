import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import RouteLede from "./RouteLede";
import {
  Tabs,
  TabsMobile,
  Hero,
  HeroMobile,
  Flight,
  Hotel,
  Bus,
  Car,
  Transfer,
} from "./Views";
import { Calendar, Trigger, pairs, today, offset, stamp } from "./Calendar";
import airports from "./airports.json";

const products = {
  flight: Flight,
  hotel: Hotel,
  bus: Bus,
  car: Car,
  transfer: Transfer,
};
const ends = {
  flight: ["from_text", "to_text"],
  hotel: ["hotel_text"],
  bus: ["bus_from_text", "bus_to_text"],
  car: ["car_from_text", "car_to_text"],
  transfer: ["transferFromAutoComplete", "transferToAutoComplete"],
};
const times = Array.from(
  { length: 48 },
  (_, i) =>
    String(Math.floor(i / 2)).padStart(2, "0") + ":" + (i % 2 ? "30" : "00"),
);
const ages = Array.from({ length: 63 }, (_, i) =>
  i === 62 ? "80+" : String(i + 18),
);
const cities = [
  ...new Set(
    airports
      .filter((t) => t.endsWith("Türkiye"))
      .map((t) => t.split(" - ").at(-1).split(",")[0])
      .filter((t) => !t.includes("(")),
  ),
];
const fold = (t) =>
  t
    .toLocaleLowerCase("tr")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("ı", "i");
const code = (t) => t?.match(/\(\s*([A-Z]{3})\s*\)/)?.[1];
const initial = {
  from_text: airports[0],
  to_text: airports[4].replace("- Antalya", "-  Antalya"),
  whereDepartDate: today,
  busDate: today,
  pickUpDate: today,
  dropOffDate: today,
  transferDepartureDate: offset(today, 2),
  pickUpTime: "16:00",
  dropOffTime: "17:00",
  pickUpTimeTransfer: "16:00",
  dropOffTimeTransfer: "17:00",
  ADULT: 1,
  CHILD: 0,
  INFANT: 0,
  adult_1: 2,
  child_1: 0,
  ADULT_transfer: 1,
  CHILD_transfer: 0,
  INFANT_transfer: 0,
  cabin: 2,
  age: "30-65",
  round: false,
  busRound: false,
  reverse: false,
};
const position = (el) => {
  const r = el.getBoundingClientRect();
  return {
    left: r.left + scrollX,
    top: r.top + scrollY,
    width: r.width,
    bottom: r.bottom + scrollY,
  };
};
const action = (fn) => ({
  role: "button",
  tabIndex: 0,
  onClick: (e) => {
    e.preventDefault();
    fn(e);
  },
});
const online = "https://www.ucuzabilet.com";
export default function Search({ mobile, visit }) {
  const [tab, select] = useState("flight"),
    [v, update] = useState(initial),
    [box, pop] = useState({}),
    [cursor, highlight] = useState(0);
  const patch = (x) => update((old) => ({ ...old, ...x })),
    close = () => pop({});
  const { popup, id, anchor } = box;
  const [from, to] = ends[tab];
  const Panel = mobile ? HeroMobile : Hero,
    Navigation = mobile ? TabsMobile : Tabs;
  const counts =
    tab === "hotel"
      ? ["adult_1", "child_1"]
      : tab === "transfer"
        ? ["ADULT_transfer", "CHILD_transfer", "INFANT_transfer"]
        : ["ADULT", "CHILD", "INFANT"];
  const total = counts.reduce((sum, n) => sum + v[n], 0);
  useEffect(() => {
    const outside = (e) => {
      if (
        !e.target.closest(
          ".passenger-search-list,#ui-datepicker-div,.ui-datepicker-trigger,.suggestions,.choices,#selDriverAge,.searchBarInput,.datepicker-box-blank",
        )
      )
        close();
    };
    const escape = (e) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  function open(popup, id, el) {
    highlight(0);
    pop({ popup, id, anchor: position(el) });
  }
  function swap() {
    patch({
      [from]: v[to] || "",
      [to]: v[from] || "",
      reverse: tab === "transfer" ? !v.reverse : v.reverse,
    });
    close();
  }
  const source =
    tab === "hotel" ||
    tab === "bus" ||
    (tab === "transfer" && (id === to) !== v.reverse)
      ? cities
      : airports;
  const query = popup === "place" ? fold(v[id] || "") : "";
  const suggestions =
    query.length >= 2
      ? source.filter((t) => fold(t).includes(query)).slice(0, 12)
      : [];
  const pick = (t) => {
    patch({ [id]: t });
    close();
  };
  function field(key) {
    if (counts.includes(key)) return { value: v[key], readOnly: true };
    let radios = {
      rbOneway: !v.round,
      rbRoundtrip: v.round,
      busOneWay: !v.busRound,
      busRoundTrip: v.busRound,
      airportTransfer: !v.reverse,
      hotelTransfer: v.reverse,
      directFlightsOnly: !!v.directFlightsOnly,
      isToLocation: !!v.isToLocation,
    };
    if (key in radios)
      return {
        checked: radios[key],
        onChange: () => {
          if (key.startsWith("rb"))
            patch(
              key === "rbOneway"
                ? { round: false, whereBackDate: null }
                : { round: true },
            );
          else if (key.startsWith("bus"))
            patch(
              key === "busOneWay"
                ? { busRound: false, busReturnDate: null }
                : { busRound: true },
            );
          else if (key.endsWith("Transfer")) swap();
          else patch({ [key]: !v[key] });
        },
      };
    if (key.includes("Time"))
      return {
        value: v[key],
        readOnly: true,
        onClick: (e) => open("time", key, e.currentTarget),
      };
    return {
      value: v[key] || "",
      autoComplete: "off",
      "aria-invalid": (box.error && id === key) || undefined,
      onClick: (e) => {
        patch({ [key]: "" });
        open("place", key, e.currentTarget);
      },
      onChange: (e) => {
        patch({ [key]: e.target.value });
        open("place", key, e.currentTarget);
      },
      onKeyDown: (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          if (suggestions[cursor]) pick(suggestions[cursor]);
          else submit();
        }
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          highlight(
            Math.max(
              0,
              Math.min(
                suggestions.length - 1,
                cursor + (e.key === "ArrowDown" ? 1 : -1),
              ),
            ),
          );
        }
      },
    };
  }
  function counter(key, delta) {
    const index = counts.indexOf(key);
    const disabled =
      delta < 0
        ? v[key] <= (index === 0 ? Math.max(1, v[counts[2]] || 0) : 0)
        : total >= 9 || (index === 2 && v[key] >= v[counts[0]]);
    return {
      ...action(() => {
        if (!disabled) patch({ [key]: v[key] + delta });
      }),
      className:
        (delta > 0 ? "input-group-append" : "input-group-prepend") +
        (disabled ? " is-disabled" : ""),
      "aria-disabled": disabled,
      "aria-label": key + (delta > 0 ? " artır" : " azalt"),
    };
  }
  function clear(key) {
    patch({
      [key]: null,
      ...(key === "whereBackDate"
        ? { round: false }
        : key === "busReturnDate"
          ? { busRound: false }
          : {}),
    });
    close();
  }
  function choose(date) {
    let next = pairs[id],
      changes = { [id]: date };
    if (id === "whereBackDate") changes.round = true;
    if (id === "busReturnDate") changes.busRound = true;
    if (next && v[next] <= date)
      changes[next] = id === "searchCheckInDate" ? offset(date, 1) : null;
    patch(changes);
    if (
      next &&
      ((id === "whereDepartDate" && v.round) ||
        (id === "busDate" && v.busRound) ||
        id === "searchCheckInDate" ||
        id === "pickUpDate")
    )
      open("date", next, document.getElementById(next).nextElementSibling);
    else close();
  }
  function DateButton({ id }) {
    return (
      <Trigger
        id={id}
        value={v[id]}
        open={(el) => open("date", id, el)}
        clear={() => clear(id)}
      />
    );
  }
  function error(key, message) {
    let el = document.getElementById(key);
    if (el.type === "hidden") el = el.nextElementSibling;
    pop({ id: key, error: message, anchor: position(el) });
  }
  function submit() {
    if (!v[from] || (tab === "flight" && !code(v[from])))
      return error(
        from,
        tab === "hotel"
          ? "* Lütfen otel, şehir, bölge seçiniz."
          : "*Lütfen kalkış noktanızı seçiniz.",
      );
    if (
      to &&
      (tab !== "car" || v.isToLocation) &&
      (!v[to] || (tab === "flight" && !code(v[to])))
    )
      return error(to, "*Lütfen varış noktanızı seçiniz.");
    if (tab === "flight") {
      if (code(v[from]) === code(v[to]))
        return error(to, "Kalkış ve varış noktaları aynı olamaz.");
      if (v.round && !v.whereBackDate)
        return error("whereBackDate", "*Lütfen dönüş tarihinizi seçiniz.");
      const q = new URLSearchParams();
      for (let [key, name] of [
        [from, "from"],
        [to, "to"],
      ]) {
        q.set(name, code(v[key]));
        if (v[key].includes("Tüm Havalimanları")) q.set(name + "IsCity", 1);
      }
      q.set("ddate", stamp(v.whereDepartDate));
      if (v.round) q.set("rdate", stamp(v.whereBackDate));
      q.set("cabintype", v.cabin);
      for (let key of counts) if (v[key]) q.set(key.toLowerCase(), v[key]);
      if (v.directFlightsOnly) q.set("directflightsonly", "on");
      let domestic = [from, to].every((k) => /Türkiye|Kıbrıs/.test(v[k]));
      q.set("flightType", domestic ? 1 : 2);
      visit(online + "/" + (domestic ? "ic" : "dis") + "-hat-arama-sonuc?" + q);
    } else {
      if (tab === "hotel" && !v.searchCheckInDate)
        return error("searchCheckInDate", "Lütfen giriş tarihini seçiniz.");
      if (tab === "hotel" && !v.searchCheckOutDate)
        return error("searchCheckOutDate", "Lütfen çıkış tarihini seçiniz.");
      visit(
        online +
          {
            hotel: "/otel",
            car: "/arac-kiralama",
            transfer: "/transfer",
            bus: "/otobus-bileti",
          }[tab],
        false,
      );
    }
  }
  const s = {
    ...v,
    mobile,
    popup,
    total,
    submit,
    field,
    close,
    counter,
    passengers: (e) => {
      e.preventDefault();
      pop(popup === "passengers" ? {} : { popup: "passengers" });
    },
    cabinProps: (n) => ({
      ...action(() => patch({ cabin: n })),
      className: "cabin-type-btn" + (n === v.cabin ? " active" : ""),
    }),
    swapButton: action(swap),
    chooseAge: (e) => {
      e.preventDefault();
      open("age", "age", e.currentTarget);
    },
    locationClass: (c) =>
      v.isToLocation && tab === "car"
        ? c.replace("pickUpDivSize", "").replace("d-none", "")
        : v.transferReturnDate && tab === "transfer"
          ? c.replace("d-none", "").replace("no-turn", "col-md-4")
          : c,
  };
  const style = anchor
    ? { left: anchor.left, top: anchor.bottom, width: anchor.width }
    : undefined;
  const Form = products[tab];
  return (
    <>
      <RouteLede
        heading={<h1>İstanbul - Antalya Ucuz Uçak Bileti</h1>}
        intro={
          <>
            <p>
              İstanbul’dan Antalya’ya en ucuz uçak bileti, Sabiha Gökçen
              Havalimanı’ndan kalkan Pegasus uçuşlarında 1.249 TL’den başlıyor.
              En hızlı İstanbul - Antalya uçuşu ise AJet ile 1 saat 10 dakika
              sürüyor.
            </p>
            <p>
              İstanbul ile Antalya arasındaki 481 km’lik mesafede günde ortalama
              32 uçuş gerçekleşiyor. Ortalama uçuş süresi 1 saat 20 dakika, en
              çok tercih edilen hava yolu ise Türk Hava Yolları.
            </p>
            <p>
              İstanbul - Antalya uçak bileti fiyatları son 6 ayda ortalama 1.850
              TL olurken en ucuz uçuşlar salı günleri gerçekleşti. Bugünkü
              ortalama bilet fiyatı 1.665 TL ile son 6 ayın ortalamasından %10
              daha düşük. Önümüzdeki 2 ay içinde uçmak için en ucuz tarih ise
              1.249 TL ile 12 Ocak 2027 Salı.
            </p>
            <div className="route-facts">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Soru</th>
                    <th scope="col">Cevap</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">
                      İstanbul’dan Antalya’ya en ucuz uçak bileti hangisi?
                    </th>
                    <td>
                      Pegasus, Sabiha Gökçen – Antalya,{" "}
                      <strong>1.249 TL</strong>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      İstanbul’dan Antalya’ya en hızlı uçuş hangisi?
                    </th>
                    <td>
                      AJet, Sabiha Gökçen – Antalya,{" "}
                      <strong>1 saat 10 dakika</strong>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      İstanbul - Antalya uçak bileti ortalama ne kadar?
                    </th>
                    <td>1.665 TL</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      İstanbul - Antalya uçuşu ortalama ne kadar sürüyor?
                    </th>
                    <td>1 saat 20 dakika</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      İstanbul’dan Antalya’ya günde ortalama kaç uçuş var?
                    </th>
                    <td>32 uçuş</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      İstanbul - Antalya arası uçuş mesafesi kaç km?
                    </th>
                    <td>481 km</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      İstanbul - Antalya uçuşlarında en çok tercih edilen hava
                      yolu hangisi?
                    </th>
                    <td>Türk Hava Yolları</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        }
      >
        <Panel>
          <Navigation
            tabProps={(key) => ({
              ...action(() => {
                select(key);
                close();
              }),
              "data-active": String(key === tab),
            })}
          >
            <Form s={s} DateButton={DateButton} />
          </Navigation>
        </Panel>
      </RouteLede>
      {createPortal(
        <>
          {popup === "date" && (
            <Calendar
              key={id}
              id={id}
              anchor={anchor}
              values={v}
              choose={choose}
              close={close}
            />
          )}
          {suggestions.length > 0 && (
            <ul
              className={
                "suggestions ui-menu ui-widget ui-widget-content ui-autocomplete ui-front flight-autocomplete-list-" +
                id
              }
              style={style}
              role="listbox"
            >
              {suggestions.map((t, n) => (
                <li
                  key={t}
                  className={
                    "ui-menu-item " +
                    (t.includes("Tüm Havalimanları")
                      ? "ui-airports-in-city "
                      : "") +
                    (n === cursor ? "selected" : "")
                  }
                  role="option"
                  aria-selected={cursor === n}
                  onMouseEnter={() => highlight(n)}
                  onClick={() => pick(t)}
                >
                  {t}
                </li>
              ))}
            </ul>
          )}
          {box.error && (
            <span
              className="field-hint"
              style={{ top: style.top, left: style.left }}
              role="alert"
            >
              {box.error}
            </span>
          )}
          {(popup === "time" || popup === "age") && (
            <div className="choices" style={style}>
              {(popup === "age" ? ["30-65", ...ages] : times).map((t) => (
                <button key={t} onClick={() => pick(t)}>
                  {t}
                </button>
              ))}
            </div>
          )}
        </>,
        document.body,
      )}
    </>
  );
}
