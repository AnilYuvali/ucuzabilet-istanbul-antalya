import { useContext, useEffect, useState } from "react";
import { stamp } from "./Calendar";
import { FarePicker, Icon } from "./FarePicker";
import FareSection from "./FareSection";
import { convert, Currency } from "./Money";
import {
  compareFlights,
  fastestFlights,
  flightDate,
  flightSummary,
} from "./fastestSchedule";
import "./fastestFlights.css";

const longest = Math.max(...fastestFlights.map((f) => f.duration));
const dateLabel = flightDate.toLocaleDateString("tr-TR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  weekday: "long",
});
const durationLabel = (minutes) =>
  `${Math.floor(minutes / 60)} sa ${minutes % 60} dk`;
const rounded = (price, unit) => Math.round(convert(price, unit));
const fare = (price, unit) =>
  rounded(price, unit).toLocaleString("tr-TR") + " " + unit;

const suffix = { PC: "'ta", VF: "'te", TK: "'nda", XQ: "'te" };

function FlightSummary({ rows }) {
  const unit = useContext(Currency);
  const { fastest, alternative } = flightSummary(rows);
  const { carrier, duration } = fastest;
  const saving = alternative
    ? rounded(fastest.price, unit) - rounded(alternative.price, unit)
    : 0;
  return (
    <div className="ff-summary">
      <div aria-live="polite" aria-atomic="true">
        En hızlı uçuş{" "}
        <strong>
          {carrier.name}
          {suffix[carrier.code]}
        </strong>
        : <strong>{durationLabel(duration)}</strong>.
        {alternative && (
          <>
            {" "}
            {alternative.carrier.name} {alternative.duration - duration} dk daha
            uzun sürüyor
            {saving > 0 &&
              ` ama ${saving.toLocaleString("tr-TR")} ${unit} daha ucuz`}
            .
          </>
        )}
      </div>
      <time dateTime="2026-12-31T09:30:25+03:00">
        {dateLabel}, 09:30 itibarıyla
      </time>
    </div>
  );
}

function FlightTimes({ flight, full = false }) {
  const { time, arrival, carrier } = flight;
  return (
    <span className="ff-times">
      <span>
        <time dateTime={time}>{time}</time>
        {full ? (
          carrier.origin
        ) : (
          <abbr title={carrier.origin}>{carrier.airport}</abbr>
        )}
      </span>
      <span className="ff-route">
        <span>
          <Icon name="airline" size={17} />
        </span>
        {full && "Direkt"}
      </span>
      <span>
        <time dateTime={arrival}>{arrival}</time>
        {full ? "Antalya (AYT)" : <abbr title="Antalya">AYT</abbr>}
      </span>
    </span>
  );
}

function FlightRow({ flight, changeCabin }) {
  const unit = useContext(Currency);
  const { carrier, time, price, cabin, duration, difference, cheapest } =
    flight;
  const cabinLabel = cabin === "Business" ? cabin : "Economy";
  const query = new URLSearchParams({
    ucuslar: carrier.code,
    tarih: stamp(flightDate),
    saat: time,
    sinif: cabin,
  });
  return (
    <tr>
      <th scope="row">
        <div className="ff-brand">
          <img src={carrier.logo} alt="" width="25" height="19" />
          <div>
            <b>{carrier.name}</b>
            {flight.business ? (
              <div className="ff-cabin">
                <FarePicker
                  field="cabin"
                  title={carrier.name + " uçuş sınıfı"}
                  options={{ Ekonomi: "Economy", Business: "Business" }}
                  allowAll={false}
                  value={cabin}
                  onChange={(key) => changeCabin(key === "Business")}
                  renderOption={(key, name) => (
                    <span className="ff-cabin-option">
                      {name}
                      <span>
                        {fare(
                          key === "Business" ? flight.business : flight.economy,
                          unit,
                        )}
                      </span>
                    </span>
                  )}
                />
              </div>
            ) : (
              cabinLabel
            )}
          </div>
        </div>
      </th>
      <td className="ff-journey">
        <FlightTimes flight={flight} />
      </td>
      <td className="ff-speed">
        <div>
          <b>{durationLabel(duration)}</b>
          {difference === 0 ? (
            <span className="ff-winner">En hızlı</span>
          ) : (
            <span className="ff-extra">
              <span className="tw-sr-only">En hızlı uçuşa göre </span>+
              {difference} dk
            </span>
          )}
          <span className="ff-direct">Direkt</span>
        </div>
        <span className="ff-track" aria-hidden="true">
          <span
            className="ff-elapsed"
            style={{ width: (duration / longest) * 100 + "%" }}
          >
            {difference > 0 && (
              <span
                className="ff-delay"
                style={{ width: (difference / duration) * 100 + "%" }}
              />
            )}
            <svg
              width="19"
              height="17"
              viewBox="0 0 20 18"
              fill="currentColor"
              stroke="white"
              strokeWidth="2"
              strokeLinejoin="round"
              paintOrder="stroke"
            >
              <path d="M19 9c0-1.6-1.3-2.8-3-2.8h-3.6L8 1.4A1.5 1.5 0 0 0 7 .9H5.5a.7.7 0 0 0-.7.9l1.9 4.7-3.1.5-1.5-1.5H.8l.8 3.5-.8 3.5h1.3L3.6 11l3.1.5-1.9 4.7a.7.7 0 0 0 .7.9H7a1.5 1.5 0 0 0 1-.5l4.4-4.8H16c1.7 0 3-1.2 3-2.8Z" />
            </svg>
          </span>
        </span>
      </td>
      <td className="ff-fare" data-low={cheapest}>
        <b aria-live="polite">{fare(price, unit)}</b>
        {cheapest && <span>En ucuz</span>}
      </td>
      <td className="ff-action">
        <a
          href={"?" + query}
          aria-label={`${carrier.name} ${time} ${cabinLabel} uçuş detayları`}
        >
          <span>Detaylar</span>
          <Icon name="arrow" size={18} />
        </a>
      </td>
    </tr>
  );
}

export default function FastestFlights() {
  const [business, setBusiness] = useState(false);
  const rows = compareFlights({ business });
  return (
    <FareSection
      id="en-hizli-ucus"
      className="fastest-flights"
      labelledBy="fastest-heading"
    >
      <h3 className="fare-subheading" id="fastest-heading">
        İstanbul'dan Antalya'ya En Hızlı Uçuş Hangisidir?
      </h3>
      <div className="fc-copy">
        <p>
          İstanbul&#39;dan Antalya&#39;ya bugünün en hızlı uçuşu, 31 Aralık 2026
          saat 09:30:25 itibarıyla Pegasus&#39;un 13:20&#39;de Sabiha Gökçen
          Havalimanı&#39;ndan (SAW) kalkıp 14:30&#39;da Antalya
          Havalimanı&#39;na (AYT) inen 1 saat 10 dakikalık, 2.350 TL&#39;lik
          direkt seferi.
        </p>
        <p>
          İkinci sırada SunExpress&#39;in 16:05&#39;te Sabiha Gökçen
          Havalimanı&#39;ndan (SAW) kalkıp 17:20&#39;de inen 1 saat 15
          dakikalık, 2.490 TL&#39;lik uçuşu yer alıyor. Üçüncü sıradaki Türk
          Hava Yolları&#39;nın 18:40&#39;ta İstanbul Havalimanı&#39;ndan (IST)
          kalkıp 20:00&#39;de inen seferi 1 saat 20 dakika sürüyor ve Economy
          sınıfında 3.150 TL.
        </p>
        <p>
          Uçuş süresi Economy ve Business sınıfında aynı; fark uçak içinde
          oturacağınız yerde ortaya çıkıyor: Türk Hava Yolları&#39;nın 7.900
          TL&#39;lik Business bileti öncelikli check-in, biniş ve bagaj
          teslimiyle havalimanında yaklaşık 30 dakika kazandırıyor. Pegasus ve
          SunExpress bu rotada yalnızca Economy sınıfı sunuyor.
        </p>
      </div>
      <div className="fc ff-board">
        <FlightSummary rows={rows} />
        <table>
          <caption className="tw-sr-only">
            {dateLabel} günü İstanbul'dan Antalya'ya her havayolunun en hızlı
            uçuşu
          </caption>
          <thead>
            <tr>
              <th scope="col">Havayolu</th>
              <th scope="col">
                <div>
                  <span>Kalkış</span>
                  <span>Varış</span>
                </div>
              </th>
              <th scope="col">Uçuş süresi</th>
              <th scope="col">Bilet fiyatı</th>
              <th scope="col">
                <span className="tw-sr-only">Uçuş detayları</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((flight) => (
              <FlightRow
                key={flight.carrier.code}
                flight={flight}
                changeCabin={setBusiness}
              />
            ))}
          </tbody>
        </table>
      </div>
    </FareSection>
  );
}

export function FlightDetail({ flight, cabin, search }) {
  const unit = useContext(Currency);
  const { carrier, duration, economy, business } = flight;
  const premium = cabin === "Business";
  useEffect(() => {
    document.title = `${carrier.name} İstanbul – Antalya, ${dateLabel} ${flight.time} | Ucuzabilet`;
  }, [carrier, flight.time]);
  return (
    <div className="container aa-details ff-detail">
      <a className="aa-back" href={window.location.pathname + "#en-hizli-ucus"}>
        <Icon name="arrow" size={17} /> En hızlı uçuşlara dön
      </a>
      <FareSection
        id="ucus-detayi"
        className="aa-itinerary"
        labelledBy="flight-title"
      >
        <div className="aa-summary">
          <h1 id="flight-title">
            <img src={carrier.logo} width="25" alt="" />
            {carrier.name} İstanbul – Antalya
          </h1>
          <time dateTime="2026-12-31">{dateLabel}</time>
        </div>
        <div className="ff-itinerary">
          <FlightTimes flight={flight} full />
          <b>Uçuş süresi {durationLabel(duration)}</b>
        </div>
        <div className="ff-ticket">
          <div>
            <b>{premium ? "Business" : "Economy"}</b> · 1 yetişkin · Tek yön
            {premium && (
              <p>
                Öncelikli check-in, biniş ve bagaj teslimiyle havalimanında
                yaklaşık 30 dakika kazanabilirsiniz.
              </p>
            )}
          </div>
          <b>{fare(premium ? business : economy, unit)}</b>
        </div>
        <a className="aa-search" href={search}>
          Bu tarihte direkt uçuş ara <Icon name="arrow" size={18} />
        </a>
      </FareSection>
    </div>
  );
}
