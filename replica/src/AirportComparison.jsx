import { useContext, useRef, useState } from "react";
import { FarePicker, Icon } from "./FarePicker";
import FareSection from "./FareSection";
import { convert, Currency } from "./Money";
import { arrivalOptions, destinations } from "./antalyaRoutes";
import AirportScene from "./AirportScene";
import {
  airportRoutes,
  groundRoute,
  startingPoints,
  startOptions,
} from "./airportRoutes";
import "./airportComparison.css";

const symbols = {
  rail: "M5 15V6q0-3 7-3t7 3v9q0 3-3 3H8q-3 0-3-3ZM5 11h14M12 4v7M8 14.5h.1m7.9 0h.1M9 18l-3 4m9-4 3 4M8 20h8",
  bus: "M5 16V6q0-3 7-3t7 3v10q0 2-2 2H7q-2 0-2-2ZM5 12h14M5 6h14M8 15h.1m7.9 0h.1M7 18v3m10-3v3M2 8v3m20-3v3",
  taxi: "M4 11l2-5h12l2 5m-16 0h16l2 3v4H2v-4Zm2 4h2m8 0h2M4 18v3m16-3v3M10 6V3h4v3M2 10l2 1m18-1-2 1",
};

function Price({ amount }) {
  const unit = useContext(Currency);
  const value = convert(amount, unit);
  return (
    value.toLocaleString("tr-TR", {
      maximumFractionDigits: value >= 1000 ? 0 : 2,
    }) +
    " " +
    unit
  );
}

function TransportTable({ route, airport }) {
  return (
    <table
      className="ap-transit"
      aria-label={airport.name + " ulaşım seçenekleri"}
    >
      <thead>
        <tr>
          <th scope="col">Ulaşım</th>
          <th scope="col">Süre</th>
          <th scope="col">Ücret</th>
        </tr>
      </thead>
      <tbody>
        {route.options.map(({ mode, label, minutes, cost, direct }) => (
          <tr key={mode}>
            <th scope="row">
              <span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={symbols[mode]} />
                </svg>
                <span className="ap-mode">
                  {label}
                  {mode !== "taxi" && (
                    <small>{direct ? "Direkt" : "Aktarmalı"}</small>
                  )}
                </span>
              </span>
            </th>
            <td>{minutes} dk</td>
            <td>
              <Price amount={cost} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function AirportDetails({ airport, route, dialog }) {
  const { name, code, flights, arrival } = airport;
  return (
    <dialog
      className="ap-dialog"
      ref={dialog}
      aria-labelledby={code + "-heading"}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current.close();
      }}
    >
      <div>
        <header>
          <h4 id={code + "-heading"}>
            {name} ({code})
          </h4>
          <button
            type="button"
            aria-label="Kapat"
            onClick={() => dialog.current.close()}
          >
            <Icon name="close" />
          </button>
        </header>
        <div className="ap-content">
          <b>
            {route.label} {arrival ? "ulaşım" : "havalimanına ulaşım"}
          </b>
          <p className="ap-stop">
            <Icon name="airport" size={16} />
            <span>
              {arrival ? route.destination : route.origin} · {route.km} km
            </span>
          </p>
          {route.options.map(({ mode, label, minutes, cost, directions }) => (
            <div className="ap-journey" key={mode}>
              <div>
                <b>{label}</b>
                <span>
                  {minutes} dk · <Price amount={cost} />
                </span>
              </div>
              <p>{directions}</p>
            </div>
          ))}
          <small>
            {route.fareNote} Taksi ücreti mesafeye, süreler trafiğe ve bağlantı
            saatlerine göre değişebilir.
          </small>
          <a href={route.map} target="_blank" rel="noopener noreferrer">
            <Icon name="airport" size={17} /> Haritada yol tarifi al{" "}
            <Icon name="arrow" size={16} />
          </a>
          <b>Direkt uçuşlar</b>
          <p>Bir yetişkin için tek yön ekonomi sınıfı başlangıç fiyatları</p>
          {flights.map(({ carrier, price }) => (
            <div className="ap-carrier" key={carrier.code}>
              <img src={carrier.logo} width="25" height="19" alt="" />
              <div>
                {carrier.name}
                <span>{carrier.airport} → AYT</span>
              </div>
              <strong>
                <Price amount={price} />
              </strong>
            </div>
          ))}
        </div>
      </div>
    </dialog>
  );
}

function AirportCard({ airport, route }) {
  const { name, code, arrival, flights } = airport;
  const dialog = useRef(null);
  const [lowest] = flights;
  return (
    <article
      className="ap-card"
      data-arrival={arrival}
      aria-labelledby={code + "-name"}
    >
      <div className="ap-sky">
        <AirportScene code={code} />
        <span>
          <Icon name="airline" size={16} />
          {arrival ? "Varış" : "Kalkış"}
        </span>
        <b>{code}</b>
      </div>
      <div className="ap-body">
        <h4 id={code + "-name"}>{name}</h4>
        <div className="ap-distance" aria-live="polite" aria-atomic="true">
          <Icon name="airport" size={16} />
          {route.label} {route.km} km
        </div>
        <TransportTable route={route} airport={airport} />
        <div className="ap-price">
          <div>En ucuz bilet</div>
          <strong>
            <Price amount={lowest.price} />
          </strong>
          <span>
            {lowest.carrier.code === "TK" ? "THY" : lowest.carrier.name},{" "}
            <time
              dateTime={
                lowest.date.toLocaleDateString("sv-SE") + "T" + lowest.time
              }
            >
              {lowest.date.toLocaleDateString("tr-TR", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}{" "}
              {lowest.time}
            </time>
          </span>
          <button
            className="ap-buy"
            type="button"
            aria-disabled="true"
            aria-label={`Bilet al, ${lowest.carrier.airport} – AYT, ${lowest.carrier.name} ${lowest.time}`}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 5h16a1 1 0 0 1 1 1v3a3 3 0 0 0 0 6v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a3 3 0 0 0 0-6V6a1 1 0 0 1 1-1Z M14 5v2m0 4v2m0 4v2" />
            </svg>
            Bilet al
          </button>
        </div>
      </div>
      <button
        className="ap-more"
        type="button"
        aria-haspopup="dialog"
        aria-label={name + " detayları"}
        onClick={() => {
          dialog.current.showModal();
          dialog.current.scrollTop = 0;
        }}
      >
        Havalimanı detayları <Icon name="arrow" size={17} />
      </button>
      <AirportDetails airport={airport} route={route} dialog={dialog} />
    </article>
  );
}

export default function AirportComparison() {
  const [start, setStart] = useState("Taksim");
  const [end, setEnd] = useState("Şehir merkezi");
  return (
    <FareSection
      id="uygun-havalimanlari"
      className="airport-comparison"
      labelledBy="airports-heading"
    >
      <h3 className="fare-subheading" id="airports-heading">
        İstanbul'dan Antalya'ya Uçuş için Hangi Havalimanları Uygundur?
      </h3>
      <div className="fc-copy">
        <p>
          İstanbul'dan Antalya'ya uçuş için kalkışta İstanbul Havalimanı (IST)
          ve Sabiha Gökçen Havalimanı (SAW), varışta Antalya Havalimanı (AYT)
          uygundur.
        </p>
      </div>
      <div className="fc ap-board">
        <div className="ap-toolbar">
          <FarePicker
            field="airport"
            title="İstanbul'da Çıkış"
            options={startOptions}
            allowAll={false}
            value={start}
            onChange={setStart}
            renderOption={(key, name) => (
              <span className="ap-point">
                {name}
                <small>{startingPoints[key].side} Yakası</small>
              </span>
            )}
          />
          <FarePicker
            field="airport"
            title="Antalya'da Varış"
            options={arrivalOptions}
            allowAll={false}
            value={end}
            onChange={setEnd}
            renderOption={(key, name) => (
              <span className="ap-point">
                {name}
                <small>Havalimanına {destinations[key].km} km</small>
              </span>
            )}
          />
        </div>
        <div className="ap-grid">
          {airportRoutes.map((airport) => (
            <AirportCard
              key={airport.code}
              airport={airport}
              route={groundRoute(airport, start, end)}
            />
          ))}
        </div>
      </div>
    </FareSection>
  );
}
