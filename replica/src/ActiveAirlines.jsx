import { useContext, useEffect, useState } from "react";
import { offset, stamp, today } from "./Calendar";
import { Currency, convert } from "./Money";
import { FarePicker, Icon } from "./FarePicker";
import FareSection from "./FareSection";
import { carriers, compareCarriers, departures } from "./airlineSchedule";
import { datedDepartures, fastestFlights, flightDate } from "./fastestSchedule";
import { FlightDetail } from "./FastestFlights";
import "./activeAirlines.css";

const calendar = Array.from({ length: 26 * 7 }, (_, i) => offset(today, i + 1));
const dates = calendar.slice(0, 7);
const dateLabel = (date) =>
  date.toLocaleDateString("tr-TR", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
const dayOptions = Object.fromEntries(
  dates.map((d) => [stamp(d), dateLabel(d)]),
);
const format = (price, unit) =>
  Math.round(convert(price, unit)).toLocaleString("tr-TR") + " " + unit;

function flightDuration(minutes) {
  return `${Math.floor(minutes / 60)} sa ${minutes % 60} dk`;
}

function SortButtons({ sort, change, mode = "count" }) {
  return (
    <div className="fc-period aa-sort" role="group" aria-label="Sıralama">
      <button
        type="button"
        aria-pressed={sort === mode}
        onClick={() => change(mode)}
      >
        {mode === "count" ? "En çok sefer" : "En erken uçuş"}
      </button>
      <button
        type="button"
        aria-pressed={sort === "price"}
        onClick={() => change("price")}
      >
        En düşük fiyat
      </button>
    </div>
  );
}

function CarrierRow({ carrier, date, best }) {
  const unit = useContext(Currency);
  const { code, name, logo, origin, count, cabins, average, low } = carrier;
  const query = new URLSearchParams({
    ucuslar: code,
    tarih: stamp(date),
    sinif: cabins[0],
  });
  return (
    <li>
      <a className="aa-row" href={"?" + query}>
        <span className="aa-brand">
          <img src={logo} alt="" width="25" height="19" />
          <span>
            <b>{name}</b>
            <span className="aa-route">
              {origin} <Icon name="arrow" size={14} /> Antalya (AYT)
            </span>
          </span>
        </span>
        <span className="aa-volume">
          <span>
            <b>{count} sefer</b> / gün
          </span>
          <span className="aa-track" aria-hidden="true">
            <span style={{ width: (count / 12) * 100 + "%" }} />
          </span>
        </span>
        <span className="aa-flight-time">
          <span className="aa-short">Uçuş süresi</span>
          <b>{flightDuration(carrier.duration)}</b>
        </span>
        <span className="aa-price" data-best={best}>
          <b>
            <span className="tw-sr-only">Ortalama fiyat </span>
            <span className="aa-short" aria-hidden="true">
              Ort.{" "}
            </span>
            {format(average, unit)}
          </b>
          <span>En düşük {format(low, unit)}</span>
        </span>
        <span className="aa-open">
          Uçuşları gör <Icon name="arrow" size={17} />
        </span>
      </a>
    </li>
  );
}

export default function ActiveAirlines() {
  const [filters, setFilters] = useState({ airport: "", day: "" });
  const [sort, setSort] = useState("count");
  const selected = dates.find((d) => stamp(d) === filters.day);
  const rows = compareCarriers({ ...filters, day: selected?.getDay(), sort });
  const lowest = Math.min(...rows.map((c) => c.average));
  const dailyTotal = rows.reduce((sum, row) => sum + row.count, 0);
  return (
    <FareSection
      id="aktif-havayollari"
      className="active-airlines"
      labelledBy="airlines-heading"
    >
      <h3 className="fare-subheading" id="airlines-heading">
        İstanbul'dan Antalya'ya Hangi Havayolları Aktif?
      </h3>
      <div className="fc-copy">
        <p>
          İstanbul’dan Antalya’ya en çok uçuş düzenleyen hava yolları{" "}
          <a href="https://www.ucuzabilet.com/THY">Türk Hava Yolları</a>,{" "}
          <a href="https://www.ucuzabilet.com/pegasus">Pegasus</a>,{" "}
          <a href="https://www.ucuzabilet.com/ajet">AJet</a> ve{" "}
          <a href="https://www.ucuzabilet.com/sunexpress">SunExpress</a>.
        </p>
        <p>
          En çok uçuş günde 12 seferle Türk Hava Yolları'nda; onu 10 seferle
          Pegasus, 8 seferle AJet ve 5 seferle SunExpress izliyor.
        </p>
        <p>
          Fiyatta sıralama değişiyor: ortalama bilet fiyatı Pegasus'ta 1.950 TL,
          AJet'te 2.050 TL, SunExpress'te 2.200 TL, Türk Hava Yolları'nda 2.900
          TL.
        </p>
        <p>
          Kısacası en fazla sefer seçeneği Türk Hava Yolları'nda, en uygun
          ortalama fiyat Pegasus'ta.
        </p>
      </div>
      <div className="fc aa-compare">
        <div className="aa-tools">
          {Object.keys(filters).map((field) => (
            <FarePicker
              key={field}
              field={field}
              value={filters[field]}
              options={field === "day" ? dayOptions : undefined}
              onChange={(value) => setFilters({ ...filters, [field]: value })}
            />
          ))}
          <span className="aa-total">
            {rows.length} havayolu · Günde {dailyTotal} sefer
          </span>
          <SortButtons sort={sort} change={setSort} />
        </div>
        <div className="aa-board">
          <div className="aa-labels" aria-hidden="true">
            <span>Havayolu ve rota</span>
            <span>Sefer sıklığı</span>
            <span>Uçuş süresi</span>
            <span>Ortalama fiyat</span>
          </div>
          <div aria-live="polite" aria-atomic="true" className="tw-sr-only">
            {rows.length} havayolu. {rows.map((r) => r.name).join(", ")}
          </div>
          <ul aria-label="İstanbul Antalya direkt uçuşları">
            {rows.map((carrier) => (
              <CarrierRow
                key={carrier.code}
                carrier={carrier}
                date={
                  selected ||
                  dates.find((d) =>
                    departures(carrier, carrier.cabins[0], d.getDay()).some(
                      (f) => f.price === carrier.low,
                    ),
                  )
                }
                best={rows.length > 1 && carrier.average === lowest}
              />
            ))}
          </ul>
        </div>
      </div>
      <div className="fc-info">
        <Icon name="info" size={16} />
        <span>
          Havayollarını sefer sıklığı, uçuş süresi ve ortalama bilet fiyatına
          göre karşılaştırın ve seçtiğiniz havayolunun uçuş detaylarını inceleyin.
        </span>
      </div>
    </FareSection>
  );
}

const params = new URLSearchParams(window.location.search);
export const selectedCarrier = carriers.find(
  (c) => c.code === params.get("ucuslar"),
);

function searchLink(carrier, date, cabin) {
  const query = new URLSearchParams({
    from: carrier.airport,
    to: "AYT",
    ddate: stamp(date),
    cabintype: cabin === "Business" ? 3 : 2,
    adult: 1,
    directflightsonly: "on",
    flightType: 1,
  });
  return "https://www.ucuzabilet.com/ic-hat-arama-sonuc?" + query;
}

export function AirlineFlights({ carrier }) {
  const selected = fastestFlights.find(
    (flight) =>
      flight.carrier === carrier &&
      params.get("tarih") === stamp(flightDate) &&
      params.get("saat") === flight.time,
  );
  if (selected) {
    const cabin =
      carrier.cabins.find((c) => c === params.get("sinif")) ||
      carrier.cabins[0];
    return (
      <FlightDetail
        flight={selected}
        cabin={cabin}
        search={searchLink(carrier, flightDate, cabin)}
      />
    );
  }
  return <AirlineSchedule carrier={carrier} />;
}

function AirlineSchedule({ carrier }) {
  const unit = useContext(Currency);
  const [date, setDate] = useState(
    () => calendar.find((d) => stamp(d) === params.get("tarih")) || dates[0],
  );
  const [cabin, setCabin] = useState(
    () =>
      carrier.cabins.find((s) => s === params.get("sinif")) ||
      carrier.cabins[0],
  );
  const [sort, setSort] = useState("time");
  const index = calendar.indexOf(date);
  const start = index - (index % 7);
  const week = calendar.slice(start, start + 7);
  useEffect(() => {
    document.title = `${carrier.name} İstanbul - Antalya Uçuşları ve Fiyatları | Ucuzabilet`;
    const url = new URL(window.location.href);
    url.searchParams.set("tarih", stamp(date));
    url.searchParams.set("sinif", cabin);
    window.history.replaceState(window.history.state, "", url);
  }, [date, cabin, carrier]);
  const flights = datedDepartures(carrier, cabin, date);
  if (sort === "price") flights.sort((a, b) => a.price - b.price);
  return (
    <div className="container aa-details">
      <a className="aa-back" href="./#aktif-havayollari">
        <Icon name="arrow" size={17} /> Havayollarını karşılaştır
      </a>
      <FareSection
        id="havayolu-ucuslari"
        className="aa-itinerary"
        labelledBy="flights-title"
      >
        <div className="aa-summary">
          <div>
            <h1 id="flights-title">
              <img src={carrier.logo} width="25" height="19" alt="" />
              {carrier.name}
            </h1>
            <p>
              {carrier.origin} → Antalya (AYT) · {flights.length} direkt uçuş
            </p>
          </div>
          {carrier.cabins.length > 1 ? (
            <div className="fc">
              <div className="fc-period" role="group" aria-label="Uçuş sınıfı">
                {carrier.cabins.map((c) => (
                  <button
                    key={c}
                    aria-pressed={c === cabin}
                    onClick={() => setCabin(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <b>{cabin}</b>
          )}
        </div>
        <div className="aa-week">
          <b>Günlük en düşük fiyatlar</b>
          <button
            type="button"
            aria-label="Önceki hafta"
            disabled={start === 0}
            onClick={() => setDate(calendar[index - 7])}
          >
            <Icon name="arrow" size={17} />
          </button>
          <button
            type="button"
            aria-label="Sonraki hafta"
            disabled={start + 7 >= calendar.length}
            onClick={() => setDate(calendar[index + 7])}
          >
            <Icon name="arrow" size={17} />
          </button>
        </div>
        <div
          className="aa-days"
          role="group"
          aria-label="Uçuş günü ve başlangıç fiyatı"
        >
          {week.map((d) => (
            <button
              type="button"
              key={stamp(d)}
              aria-pressed={d === date}
              onClick={() => setDate(d)}
            >
              {dateLabel(d)}
              <b>
                {format(
                  Math.min(
                    ...datedDepartures(carrier, cabin, d).map((f) => f.price),
                  ),
                  unit,
                )}
              </b>
            </button>
          ))}
        </div>
        <div className="aa-summary fc">
          <h2 aria-live="polite">
            {date.toLocaleDateString("tr-TR", {
              day: "numeric",
              month: "long",
              year: "numeric",
              weekday: "long",
            })}
          </h2>
          <SortButtons sort={sort} mode="time" change={setSort} />
        </div>
        <ul className="aa-list" aria-live="polite">
          {flights.map((f) => (
            <li key={f.time}>
              <span>
                {carrier.airport} <b>{f.time}</b>
              </span>
              <span className="aa-duration">
                <Icon name="airline" size={16} />
                {flightDuration(f.duration ?? carrier.duration)}
              </span>
              <span>
                <b>
                  {f.arrival}
                  {f.nextDay && <sup title="Ertesi gün">+1</sup>}
                </b>{" "}
                AYT
              </span>
              <b>{format(f.price, unit)}</b>
            </li>
          ))}
        </ul>
        <a className="aa-search" href={searchLink(carrier, date, cabin)}>
          Bu tarihteki tüm direkt uçuşları ara <Icon name="arrow" size={18} />
        </a>
      </FareSection>
    </div>
  );
}
