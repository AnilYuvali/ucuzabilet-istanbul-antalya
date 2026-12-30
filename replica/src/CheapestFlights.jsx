import {
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { offset, stamp, today } from "./Calendar";
import { Currency, convert } from "./Money";
import { FarePicker, Icon } from "./FarePicker";
import FareSection from "./FareSection";
import Faq from "./Faq";
import {
  airlinesFirst,
  cheapestFlights,
  flightsOn,
  roundTrips,
} from "./lowestFares";
import { questions } from "./cheapestFaq";
import "./cheapestFlights.css";

// Tickets are on sale from tomorrow for the next 26 weeks.
const first = offset(today, 1);
const last = offset(today, 26 * 7);
const step = 4;
const limit = 3 * step;
const allFlights =
  "https://www.ucuzabilet.com/ic-hat-arama-sonuc?from=IST&fromIsCity=1&to=AYT&ddate=30.01.2027&cabintype=2&adult=1&flightType=1";
const headers = ["Havayolu ve rota", "Uçuş tarihi ve saati", "Bilet Fiyatı"];
const weekdays = [
  ["Pt", "Pazartesi"],
  ["Sa", "Salı"],
  ["Ça", "Çarşamba"],
  ["Pe", "Perşembe"],
  ["Cu", "Cuma"],
  ["Ct", "Cumartesi"],
  ["Pz", "Pazar"],
];

const text = (date, options) => date.toLocaleDateString("tr-TR", options);
const fullDate = (date) =>
  text(date, {
    day: "numeric",
    month: "long",
    year: "numeric",
    weekday: "long",
  });
const span = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "long",
  year: "numeric",
});
const monthOf = (date, shift = 0) =>
  new Date(date.getFullYear(), date.getMonth() + shift, 1);
const daysIn = (month) => offset(monthOf(month, 1), -1).getDate();
const within = (date) => (date < first ? first : date > last ? last : date);

function searchLink({ carrier, legs: [out, back] }) {
  return (
    "https://www.ucuzabilet.com/ic-hat-arama-sonuc?" +
    new URLSearchParams([
      ["from", carrier.airport],
      ["to", "AYT"],
      ["ddate", stamp(out.date)],
      ...(back ? [["rdate", stamp(back.date)]] : []),
      ["cabintype", 2],
      ["adult", 1],
      ["directflightsonly", "on"],
      ["flightType", 1],
    ])
  );
}

// The full list opens on the dates that were searched.
function allFlightsLink({ from, to }) {
  if (!from) return allFlights;
  const url = new URL(allFlights);
  url.searchParams.set("ddate", stamp(from));
  if (to) url.searchParams.set("rdate", stamp(to));
  return url.href;
}

// Two months with the lowest fare of each day, opening on the cheapest day
// until a date is picked. Once the departure is set, the later days show the
// round trip that returns on them. Arrow keys move through the days; the day
// that takes focus is the only one in the tab order.
function FareCalendar({ id, box, draft, picking, airline, choose, clear }) {
  const unit = useContext(Currency);
  const [count, setCount] = useState(2);
  const [cursor, setCursor] = useState(
    () =>
      draft[picking] ||
      draft.from ||
      cheapestFlights({ from: first, to: last, airline })[0].date,
  );
  const [month, setMonth] = useState(() => monthOf(cursor));
  const [hover, setHover] = useState(null);
  const focus = useRef(true);

  useLayoutEffect(() => {
    const fit = () =>
      setCount(box.current.parentElement.clientWidth >= 660 ? 2 : 1);
    fit();
    box.current.scrollIntoView({ block: "nearest", behavior: "smooth" });
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [box]);

  const out = picking === "to" ? draft.from : null;
  const months = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => {
        const start = monthOf(month, index);
        const days = Array.from({ length: daysIn(start) }, (_, i) =>
          offset(start, i),
        );
        const fares = days.map((date) =>
          date < first || date > last || (out && date <= out)
            ? null
            : out
              ? roundTrips({ from: out, to: date, airline })[0].price
              : Math.min(
                  ...flightsOn(date)
                    .filter((f) => !airline || f.carrier.code === airline)
                    .map((f) => f.price),
                ),
        );
        return {
          start,
          days,
          fares,
          best: Math.min(...fares.filter(Boolean)),
        };
      }),
    [month, count, airline, out],
  );
  const open = months.flatMap(({ days }) =>
    days.filter((date) => date >= first && date <= last),
  );
  const ticket = out ? "gidiş-dönüş bileti" : "bileti";
  // Follow the pointer once the departure is set, to preview the range.
  const end =
    picking === "to" && draft.from && hover > draft.from ? hover : draft.to;
  const anchor = open.find((date) => +date === +cursor) || open[0];

  useEffect(() => {
    if (!focus.current) return;
    focus.current = false;
    box.current
      .querySelector(`[data-day="${stamp(anchor)}"]`)
      ?.focus({ preventScroll: true });
  });

  function show(date) {
    const target = within(date);
    focus.current = true;
    setCursor(target);
    if (target < month) setMonth(monthOf(target));
    else if (target >= monthOf(month, count))
      setMonth(monthOf(target, 1 - count));
  }
  function handleKey(event) {
    const days = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[
      event.key
    ];
    const turn = { PageUp: -1, PageDown: 1 }[event.key];
    if (days) show(offset(anchor, days));
    else if (turn) {
      const start = monthOf(anchor, turn);
      show(offset(start, Math.min(anchor.getDate(), daysIn(start)) - 1));
    } else return;
    event.preventDefault();
  }

  return (
    <div
      className="cf-calendar"
      id={id}
      ref={box}
      role="dialog"
      aria-label={
        picking === "to" ? "Dönüş tarihi seçin" : "Gidiş tarihi seçin"
      }
      data-months={count}
    >
      <div
        className="cf-months"
        onKeyDown={handleKey}
        onPointerLeave={() => setHover(null)}
      >
        <button
          type="button"
          className="cf-turn"
          aria-label="Önceki ay"
          disabled={month <= monthOf(first)}
          onClick={() => setMonth(monthOf(month, -1))}
        >
          <Icon name="arrow" size={17} />
        </button>
        <button
          type="button"
          className="cf-turn"
          aria-label="Sonraki ay"
          disabled={monthOf(month, count) > last}
          onClick={() => setMonth(monthOf(month, 1))}
        >
          <Icon name="arrow" size={17} />
        </button>
        {months.map(({ start, days, fares, best }) => (
          <table key={+start}>
            <caption>{text(start, { month: "long", year: "numeric" })}</caption>
            <thead>
              <tr>
                {weekdays.map(([short, name]) => (
                  <th scope="col" key={short} abbr={name}>
                    {short}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from(
                { length: Math.ceil((days.length + lead(start)) / 7) },
                (_, week) => (
                  <tr key={week}>
                    {weekdays.map((_, column) => {
                      const index = week * 7 + column - lead(start);
                      const date = days[index];
                      if (!date) return <td key={column} />;
                      const fare = fares[index];
                      const edge =
                        +date === +draft.from
                          ? "from"
                          : +date === +draft.to
                            ? "to"
                            : undefined;
                      return (
                        <td
                          key={column}
                          data-band={
                            !draft.from || !end
                              ? undefined
                              : +date === +draft.from
                                ? "start"
                                : +date === +end
                                  ? "end"
                                  : date > draft.from && date < end
                                    ? "middle"
                                    : undefined
                          }
                        >
                          <button
                            type="button"
                            className="cf-day"
                            data-day={stamp(date)}
                            data-edge={edge}
                            data-best={fare === best}
                            disabled={date < first || date > last}
                            tabIndex={date === anchor ? 0 : -1}
                            aria-pressed={!!edge}
                            aria-label={
                              fullDate(date) +
                              (fare
                                ? `, en ucuz ${ticket} ${amount(fare, unit)} ${unit}` +
                                  (fare === best ? ", ayın en ucuz günü" : "")
                                : "")
                            }
                            onPointerEnter={() => setHover(date)}
                            onClick={() => {
                              setCursor(date);
                              choose(date);
                            }}
                          >
                            <span>{date.getDate()}</span>
                            {fare && <small>{amount(fare, unit)}</small>}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ),
              )}
            </tbody>
          </table>
        ))}
      </div>
      <div className="cf-key">
        <span>
          Günün en ucuz {ticket}, {unit}
        </span>
        <span>
          <i />
          Ayın en ucuz günü
        </span>
        <button
          type="button"
          disabled={!draft.from}
          onClick={() => {
            focus.current = true;
            clear();
          }}
        >
          Temizle
        </button>
      </div>
    </div>
  );
}

// Monday first.
const lead = (start) => (start.getDay() + 6) % 7;
const amount = (price, unit) =>
  Math.round(convert(price, unit)).toLocaleString("tr-TR");

function Times({ flight }) {
  return (
    <>
      <span className="tw-sr-only">, </span>
      <time>{flight.time}</time> – <time>{flight.arrival}</time>
      {flight.nextDay && <sup title="Ertesi gün">+1</sup>}
      <span className="tw-sr-only">, </span>
    </>
  );
}

// What the list shows. Opens on hover, on keyboard focus and on tap, and stays
// open while the pointer is over the text.
function Hint() {
  const id = useId();
  const root = useRef(null);
  const tip = useRef(null);
  const [open, setOpen] = useState(false);

  // Centre the text under the icon, inside the width of the heading block.
  useLayoutEffect(() => {
    if (!open) return;
    function place() {
      const box = tip.current;
      const host = box.offsetParent.getBoundingClientRect();
      const icon = root.current.firstChild.getBoundingClientRect();
      const centre = icon.left + icon.width / 2 - host.left;
      const room = host.width - box.offsetWidth;
      box.style.left =
        Math.max(0, Math.min(room, centre - box.offsetWidth / 2)) + "px";
    }
    const outside = (event) => {
      if (!root.current.contains(event.target)) setOpen(false);
    };
    place();
    window.addEventListener("resize", place);
    document.addEventListener("pointerdown", outside, true);
    return () => {
      window.removeEventListener("resize", place);
      document.removeEventListener("pointerdown", outside, true);
    };
  }, [open]);

  const hover = (state) => (event) => {
    if (event.pointerType === "mouse") setOpen(state);
  };
  return (
    <div
      className="cf-hint"
      ref={root}
      data-open={open}
      onPointerEnter={hover(true)}
      onPointerLeave={hover(false)}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        event.stopPropagation();
        setOpen(false);
      }}
    >
      <button
        type="button"
        aria-label="En ucuz uçuşlar hakkında bilgi"
        aria-expanded={open}
        aria-describedby={id}
        onFocus={(event) => {
          if (event.target.matches(":focus-visible")) setOpen(true);
        }}
        onBlur={() => setOpen(false)}
        onClick={(event) =>
          // A mouse click arrives with the text already open from the hover.
          setOpen(event.nativeEvent.pointerType === "mouse" || !open)
        }
      >
        <Icon name="info" size={18} />
      </button>
      <div className="cf-tip" id={id} ref={tip} role="tooltip">
        <ul>
          <li>
            En ucuz uçuşlar, Ucuzabilet&#39;in kendi veritabanında yer alan en
            ucuz uçuşları ifade etmektedir.
          </li>
          <li>
            Tarih seçimi yapılmadığında tablodaki ilk dört uçak bileti Türk Hava
            yolları, Pegasus, Ajet ve SunExpress havayollarının en uygun fiyatlı
            seferini gösterir.
          </li>
        </ul>
      </div>
    </div>
  );
}

// A flight, or a round trip with its two flights and their total.
function Row({ ticket, best, unit, order }) {
  const { carrier, legs, price } = ticket;
  const [out, back] = legs;
  const link = searchLink(ticket);
  return (
    <tr
      style={{ "--order": order }}
      onClick={(event) => {
        if (!event.target.closest("a")) window.location.assign(link);
      }}
    >
      <th scope="row">
        <span className="cf-carrier">
          <img src={carrier.logo} width="25" height="19" alt="" />
          <span>
            <b>{carrier.name}</b>
            <span className="cf-route">
              {carrier.origin} <Icon name={back ? "swap" : "arrow"} size={14} />{" "}
              Antalya (AYT)
            </span>
          </span>
        </span>
      </th>
      <td>
        {back ? (
          <span className="cf-legs">
            {legs.map((leg, index) => (
              <span className="cf-leg" key={index}>
                <small>{index ? "Dönüş" : "Gidiş"}</small>
                <b>
                  {text(leg.date, {
                    day: "numeric",
                    month: "short",
                    weekday: "short",
                  })}
                </b>
                <span>
                  <Times flight={leg} />
                </span>
              </span>
            ))}
          </span>
        ) : (
          <span className="cf-when">
            <b>
              {text(out.date, {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}{" "}
              <span className="cf-long">
                {text(out.date, { weekday: "long" })}
              </span>
              <span className="cf-short" aria-hidden="true">
                {text(out.date, { weekday: "short" })}
              </span>
            </b>
            <span>
              <Times flight={out} />
              <i>Direkt</i>
            </span>
          </span>
        )}
      </td>
      <td>
        <span className="cf-price">
          <b>
            {amount(price, unit)} {unit}
          </b>
          {back && <small>gidiş-dönüş</small>}
          {best && <span className="cf-tag">En ucuz</span>}
        </span>
      </td>
      <td className="cf-action">
        <a
          href={link}
          aria-label={
            `${carrier.name}, ${fullDate(out.date)} ${out.time} ` +
            (back
              ? `gidiş ve ${fullDate(back.date)} ${back.time} dönüş uçuşu`
              : "uçuşu") +
            " için bilet ara"
          }
        >
          <Icon name="arrow" size={17} />
        </a>
      </td>
    </tr>
  );
}

export default function CheapestFlights() {
  const unit = useContext(Currency);
  const [draft, setDraft] = useState({ from: null, to: null });
  const [search, setSearch] = useState(draft);
  const [airline, setAirline] = useState("");
  const [shown, setShown] = useState(step);
  const [picking, setPicking] = useState(null);
  // Rows slide in only after the first change, not when the page loads.
  const [live, setLive] = useState(false);
  const id = useId();
  const dates = useRef(null);
  const calendar = useRef(null);
  const submit = useRef(null);

  // One day or the whole season one way; two dates make round trips. With no
  // date the list opens on the cheapest flight of each airline.
  const tickets = useMemo(
    () =>
      search.to
        ? roundTrips({ ...search, airline })
        : (search.from ? (flights) => flights : airlinesFirst)(
            cheapestFlights({
              from: search.from || first,
              to: search.from || last,
              airline,
            }),
          ).map((flight) => ({
            carrier: flight.carrier,
            legs: [flight],
            price: flight.price,
          })),
    [search, airline],
  );
  const rows = tickets.slice(0, shown);
  const total = tickets.length.toLocaleString("tr-TR");
  const carrier = rows[0].carrier.name;
  const pending = +draft.from !== +search.from || +draft.to !== +search.to;

  useEffect(() => {
    if (!picking) return;
    const outside = (event) => {
      if (
        !dates.current.contains(event.target) &&
        !calendar.current.contains(event.target)
      )
        setPicking(null);
    };
    document.addEventListener("pointerdown", outside, true);
    return () => document.removeEventListener("pointerdown", outside, true);
  }, [picking]);

  function choose(date) {
    if (picking === "to" && draft.from && date >= draft.from) {
      setDraft({ from: draft.from, to: date > draft.from ? date : null });
      setPicking(null);
      submit.current.focus();
    } else {
      setDraft({ from: date, to: draft.to > date ? draft.to : null });
      setPicking("to");
    }
  }
  function find() {
    setPicking(null);
    if (!pending) return;
    setSearch(draft);
    setShown(step);
    setLive(true);
  }
  // A date that is removed leaves the list at once, so the table never shows
  // a search the fields no longer do.
  function remove(dates) {
    setDraft({ ...draft, ...dates });
    setSearch({ ...search, ...dates });
    setShown(step);
    setLive(true);
  }
  function field(name, label, empty) {
    const date = draft[name];
    return (
      <button
        type="button"
        className="cf-date"
        aria-haspopup="dialog"
        aria-expanded={picking === name}
        aria-controls={picking ? id : undefined}
        data-empty={!date}
        onClick={() =>
          setPicking(
            picking === name
              ? null
              : name === "to" && !draft.from
                ? "from"
                : name,
          )
        }
      >
        {name === "from" && <Icon name="day" />}
        <span>
          {label}
          <span className="cf-term"> tarihi</span>
        </span>
        <b>
          {date ? (
            <>
              {text(date, { day: "numeric", month: "short" })}
              <span className="cf-year"> {date.getFullYear()}</span>
              <span className="cf-weekday">
                , {text(date, { weekday: "short" })}
              </span>
            </>
          ) : (
            empty
          )}
        </b>
      </button>
    );
  }

  return (
    <FareSection
      id="en-ucuz-ucus"
      className="cheapest-flights"
      labelledBy="cheapest-heading"
    >
      <div className="cf-title">
        <h2 className="fare-subheading" id="cheapest-heading">
          İstanbul'dan Antalya'ya En Ucuz Uçuş Hangisidir?
        </h2>
        <Hint />
      </div>
      <div className="fc-copy">
        <p>
          İstanbul’dan Antalya’ya en ucuz uçuş, AJet’in{" "}
          <strong>12 Ocak 2027 saat 07.30’da</strong> Sabiha Gökçen
          Havalimanı’ndan (SAW) Antalya Havalimanı’na (AYT) düzenlediği{" "}
          <strong>1.490 TL’lik</strong> direkt sefer.
        </p>
        <p>
          Aynı rotada SunExpress’in en ucuz uçuşu 13 Ocak saat 09.15’te{" "}
          <strong>1.590 TL</strong>, Pegasus’un ise 14 Ocak saat 10.45’te{" "}
          <strong>1.690 TL</strong>. Türk Hava Yolları’nın İstanbul
          Havalimanı’ndan (IST) Antalya Havalimanı’na (AYT) en ucuz uçuşu 15
          Ocak saat 06.50’de <strong>2.450 TL</strong>.
        </p>
      </div>
      <div className="fc cf-finder">
        <div
          className="cf-tools"
          onKeyDown={(event) => {
            if (event.key !== "Escape" || !picking) return;
            event.stopPropagation();
            dates.current.querySelector("[aria-expanded=true]").focus();
            setPicking(null);
          }}
        >
          <div
            className="cf-dates"
            ref={dates}
            role="group"
            aria-label="Uçuş tarihi"
            data-open={!!picking}
          >
            {field("from", "Gidiş", "Tarih seçin")}
            {field("to", "Dönüş", "Dönüş ekle")}
            {draft.to && (
              <button
                type="button"
                className="cf-clear"
                aria-label="Dönüş tarihini kaldır"
                onClick={() => remove({ to: null })}
              >
                <Icon name="close" size={14} />
              </button>
            )}
          </div>
          <button
            type="button"
            className="cf-submit"
            ref={submit}
            data-pending={pending}
            onClick={find}
          >
            <Icon name="search" size={17} />
            Ara
          </button>
          <FarePicker
            field="airline"
            value={airline}
            onChange={(code) => {
              setAirline(code);
              setShown(step);
              setLive(true);
            }}
          />
          {picking && (
            <FareCalendar
              id={id}
              box={calendar}
              draft={draft}
              picking={picking}
              airline={airline}
              choose={choose}
              clear={() => {
                remove({ from: null, to: null });
                setPicking("from");
              }}
            />
          )}
        </div>
        <div className="cf-board" data-live={live} data-round={!!search.to}>
          <table className="cf-table">
            <caption className="tw-sr-only">
              İstanbul'dan Antalya'ya en ucuz{" "}
              {search.to ? "gidiş-dönüş uçak biletleri" : "uçak biletleri"}, en
              düşük fiyattan başlayarak
            </caption>
            <thead>
              <tr>
                {headers.map((title, index) => (
                  <th scope="col" key={title}>
                    {index === 2 && search.to ? "Gidiş-dönüş Fiyatı" : title}
                  </th>
                ))}
                <th scope="col">
                  <span className="tw-sr-only">Bilet ara</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((ticket, index) => (
                <Row
                  key={
                    ticket.carrier.code +
                    ticket.legs.map((leg) => stamp(leg.date) + leg.time)
                  }
                  ticket={ticket}
                  best={ticket.price === tickets[0].price}
                  unit={unit}
                  order={index % step}
                />
              ))}
            </tbody>
          </table>
          <div className="cf-foot">
            <p className="tw-sr-only" aria-live="polite" aria-atomic="true">
              {!search.from ? (
                <b>Tüm tarihlerde</b>
              ) : search.to ? (
                <>
                  <b>{span.formatRange(search.from, search.to)}</b> için
                </>
              ) : (
                <>
                  <b>{fullDate(search.from)}</b> günü
                </>
              )}{" "}
              {airline && carrier + " ile "}
              {total} {search.to ? "direkt gidiş-dönüş bileti" : "uçuş"}, en
              ucuz {rows.length} tanesi listeleniyor
            </p>
            {shown < Math.min(limit, tickets.length) ? (
              <button
                type="button"
                className="cf-more"
                onClick={() => {
                  setShown(shown + step);
                  setLive(true);
                }}
              >
                Daha fazla göster <Icon name="down" size={16} />
              </button>
            ) : (
              <a className="cf-more" href={allFlightsLink(search)}>
                Tüm uçuşları göster <Icon name="arrow" size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="fc-info">
        <Icon name="info" size={16} />
        <span>
          Gidiş tarihinizi seçip arayın; tablo o günün en ucuz İstanbul -
          Antalya uçuşlarını listelesin. Dönüş tarihi eklerseniz her gidiş
          uçuşu, aynı havayolunun en ucuz dönüş uçuşuyla birlikte toplam
          fiyatıyla gösterilir. Beğendiğiniz biletin üzerine tıklayarak doğrudan
          ilgili biletin arama sayfasına geçin.
        </span>
      </div>
      <Faq questions={questions} />
    </FareSection>
  );
}
