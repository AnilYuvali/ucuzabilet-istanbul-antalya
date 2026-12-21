import { Currency, convert } from "./Money";
import { Fragment, useContext, useState, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Swiper, { Navigation, Pagination, A11y } from "swiper";
import { CampaignFrame } from "./Views";
import items from "./campaigns.json";
import graphs from "./fares.json";

export function Promotions({ mobile }) {
  const [filter, change] = useState("all");
  const slider = useRef(null);
  const cards = items.filter((item) => item.categories.includes(filter));
  useLayoutEffect(() => {
    const el = slider.current;
    const carousel = new Swiper(el, {
      modules: [Navigation, Pagination, A11y],
      slidesPerView: mobile ? 1 : 4,
      spaceBetween: 10,
      breakpoints: {
        639: { slidesPerView: 1 },
        767: { slidesPerView: 3 },
        1024: { slidesPerView: 4 },
      },
      navigation: {
        prevEl: el.querySelector(".swiper-button-prev"),
        nextEl: el.querySelector(".swiper-button-next"),
      },
      pagination: {
        el: el.querySelector(".swiper-pagination"),
        clickable: true,
        dynamicBullets: true,
        dynamicMainBullets: 3,
      },
      preloadImages: false,
      resizeObserver: true,
    });
    return () => carousel.destroy(true, true);
  }, [mobile, filter]);
  return (
    <CampaignFrame mobile={mobile} filter={filter} change={change}>
      <div
        ref={slider}
        key={filter}
        className="swiper-container campaign-home new-brand-swiper"
      >
        <div className="swiper-wrapper">
          {cards.map((c, i) => (
            <div key={i} className="swiper-slide campaign-item">
              <a href={c.href}>
                <img
                  className="homepageRowImg"
                  width="270"
                  height="209"
                  loading="lazy"
                  src={c.image}
                  alt={c.title}
                />{" "}
                <span className="rowCampaignInfo">{c.title}</span>
              </a>
            </div>
          ))}
        </div>
        <div className="swiper-pagination" />
        <div className="swiper-button-prev" />
        <div className="swiper-button-next" />
      </div>
    </CampaignFrame>
  );
}

const logos = {
  PC: "./media/44-25px-PC.png",
  VF: "./media/45-25px-VF.png",
  TK: "./media/56-25px-TK.png",
};
function Tooltip({ tip: { d, left, top } }) {
  const unit = useContext(Currency);
  return createPortal(
    <div className="cfc-tooltip tw-pointer-events-none" style={{ left, top }}>
      <div className="tt-content">
        <span className="tt-carrier">
          <img src={logos[d.carrier]} alt="" />
          {d.carriername}
        </span>
        <ul className="tt-list">
          <li className="cfc-last-seat">
            {d.seatnumber < 5 ? "Son " + d.seatnumber + " koltuk" : ""}
          </li>
          <li>
            {d.segmentsize > 1 ? d.segmentsize - 1 + " Aktarma" : "Aktarmasız"}
          </li>
          <li />
          <li>Kalkış : {d.departuretime}</li>
          <li>Varış : {d.arrivaltime}</li>
          <li>
            Uçuş süresi: {Math.floor(d.flighttime / 60)} saat{" "}
            {d.flighttime % 60} dk
          </li>
          <li />
          <li />
        </ul>
        <span className="cfc-update">Son güncelleme: {d.searchtime}</span>
        <span className="cfc-tt-price">
          {unit === "TL" ? d.amount : convert(d.amount, unit).toFixed(2)} {unit}
        </span>
      </div>
    </div>,
    document.body,
  );
}
export function Fares({ visit }) {
  const [index, set] = useState(0),
    [tip, hover] = useState(null);
  const unit = useContext(Currency);
  const g = graphs[index];
  function arrow(next) {
    const disabled = next ? index === graphs.length - 1 : index === 0;
    const name = next ? "next" : "prev";
    return (
      <span
        className={disabled ? "disabled" : ""}
        id={"btn-calendar-graph-" + name}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-label={next ? "Sonraki ay" : "Önceki ay"}
        onClick={() => !disabled && set(index + (next ? 1 : -1))}
      >
        <img
          width="6"
          height="12"
          alt="chart arrow"
          src={
            next
              ? "./media/23-chart-arrow-right.svg"
              : "./media/24-chart-arrow-left.svg"
          }
        />
      </span>
    );
  }
  return (
    <div className="col-md-12" id="monthCalendarContent">
      <div id="monthCalendarGraphContent">
        <div
          className={
            "calendarGraphArea" + (index ? "" : " calendarGraphAreaLanding")
          }
        >
          <div className={g.className}>
            <ul>
              {g.days.map((d) => (
                <Fragment key={d.flightDate}>
                  <li
                    data-flight-date={d.flightDate}
                    key={d.flightDate}
                    data-clickable={d.clickable}
                    role="button"
                    tabIndex={0}
                    onMouseEnter={(e) => {
                      let r = e.currentTarget.getBoundingClientRect();
                      hover({
                        left: r.left + scrollX,
                        top: r.top + scrollY - 116,
                        d,
                      });
                    }}
                    onMouseLeave={() => hover(null)}
                    onClick={() =>
                      visit(
                        "https://www.ucuzabilet.com/ic-hat-arama-sonuc?from=IST&fromIsCity=1&to=AYT&ddate=" +
                          d.flightDate +
                          "&cabintype=2&adult=1&flightType=1",
                      )
                    }
                  >
                    <span style={{ height: d.top, display: "block" }} />{" "}
                    <span
                      className={d.bar}
                      style={{ height: d.height, marginBottom: -1 }}
                    />{" "}
                    <span className={d.base} />{" "}
                    <span className="graphDay">
                      {d.day.slice(0, 2)}
                      <br />
                      {d.day.slice(2)}
                    </span>
                  </li>{" "}
                </Fragment>
              ))}
            </ul>
            {g.lines.map(([price, height]) => (
              <div
                key={price}
                title={price}
                className="graphPriceLine"
                style={{ height }}
              >
                <label className="priceCurrencyLabelArea priceCurrencyNoFraction">
                  <en className="currencyIntPart">
                    {Math.round(convert(price, unit))}
                  </en>{" "}
                  <em className="currencyIconPart">
                    {" "}
                    {unit === "TL" ? "TRY" : unit}
                  </em>
                </label>
              </div>
            ))}
            <div className="graphLineMonthArea">
              {g.months.map(([name, width]) => (
                <Fragment key={name}>
                  <span className="graphLineMonth" key={name} style={{ width }}>
                    <span className="graphLineMonthName">{name}</span>
                  </span>{" "}
                </Fragment>
              ))}
            </div>
          </div>
          <span className="graphDescription">
            Grafik, günlük tahmini fiyatları gösterir.
          </span>
          {arrow(false)}
          {arrow(true)}
        </div>
      </div>
      {tip && <Tooltip tip={tip} />}
    </div>
  );
}
