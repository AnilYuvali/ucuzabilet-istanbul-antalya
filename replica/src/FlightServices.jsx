import {
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { offset, stamp, today } from "./Calendar";
import { Currency, convert } from "./Money";
import { Icon } from "./FarePicker";
import FareSection from "./FareSection";
import { departures } from "./airlineSchedule";
import { bagSizes, bagStep, compareServices } from "./farePackages";
import { serviceQuestions } from "./serviceQuestions";
import "./flightServices.css";

const extras = { seat: ["Koltuk seçimi", "cabin"], meal: ["İkram", "cup"] };
const extraBag = (kg) => kg - bagSizes[0] + " kg ek bagaj";
const headers = [
  "Havayolu ve paket",
  "Bagaj",
  "Koltuk seçimi",
  "İkram",
  "Aktarma",
  "Toplam fiyat",
];
const week = Array.from({ length: 7 }, (_, i) => offset(today, i + 1));
const list = new Intl.ListFormat("tr", { type: "conjunction" });

function flightsLink(option) {
  if (option.stops)
    return (
      "https://www.ucuzabilet.com/ic-hat-arama-sonuc?" +
      new URLSearchParams({
        from: option.airport,
        to: "AYT",
        ddate: stamp(week[0]),
        cabintype: 2,
        adult: 1,
        flightType: 1,
      })
    );
  // Open the day that carries the fare shown in the row.
  const date = week.find((day) =>
    departures(option, "Ekonomi", day.getDay()).some(
      (flight) => flight.price === option.fare,
    ),
  );
  return (
    "?" +
    new URLSearchParams({
      ucuslar: option.code,
      tarih: stamp(date),
      sinif: "Ekonomi",
    })
  );
}

// Slide rows to their new rank so a re-sort stays readable.
function useRankMotion(order) {
  const nodes = useRef(new Map());
  const tops = useRef(new Map());
  const last = useRef(order);
  useLayoutEffect(() => {
    const moved =
      last.current !== order &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches;
    last.current = order;
    for (const [id, node] of nodes.current) {
      const top = node.offsetTop;
      const before = tops.current.get(id);
      tops.current.set(id, top);
      if (moved && before != null && before !== top)
        node.animate(
          [
            { transform: `translateY(${before - top}px)` },
            { transform: "none" },
          ],
          { duration: 280, easing: "cubic-bezier(0.2, 0.7, 0.25, 1)" },
        );
    }
    for (const id of tops.current.keys())
      if (!nodes.current.has(id)) tops.current.delete(id);
  });
  return (id) => (node) => {
    nodes.current.set(id, node);
    return () => nodes.current.delete(id);
  };
}

function Mark({ selected }) {
  return (
    <i className="sv-mark">
      <Icon name={selected ? "check" : "plus"} size={selected ? 10 : 16} />
    </i>
  );
}

// Extra baggage on top of the allowance every ticket includes.
function BagPicker({ kg, onChange }) {
  const id = useId();
  const root = useRef(null);
  const [cursor, setCursor] = useState(null);
  const open = cursor !== null;
  const selected = bagSizes.indexOf(kg);
  const [included] = bagSizes;

  useEffect(() => {
    if (!open) return;
    const outside = (event) => {
      if (!root.current.contains(event.target)) setCursor(null);
    };
    document.addEventListener("pointerdown", outside, true);
    return () => document.removeEventListener("pointerdown", outside, true);
  }, [open]);

  function choose(index) {
    onChange(bagSizes[index]);
    setCursor(null);
  }
  function handleKey(event) {
    const { key } = event;
    if (key === "Tab") {
      setCursor(null);
      return;
    }
    if (key === "Escape") {
      if (!open) return;
      event.stopPropagation();
      setCursor(null);
    } else if (key === "ArrowDown" || key === "ArrowUp") {
      const step = key === "ArrowDown" ? 1 : -1;
      setCursor(
        open ? (cursor + step + bagSizes.length) % bagSizes.length : selected,
      );
    } else if (key === "Enter" || key === " ") {
      if (open) choose(cursor);
      else setCursor(selected);
    } else return;
    event.preventDefault();
  }

  return (
    <div className="fc-field" ref={root} data-open={open}>
      <button
        type="button"
        className="sv-add"
        role="combobox"
        aria-label="Ek bagaj"
        aria-expanded={open}
        aria-controls={id}
        aria-activedescendant={open ? id + cursor : undefined}
        data-selected={kg > included}
        onKeyDown={handleKey}
        onBlur={() => setCursor(null)}
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          setCursor(open ? null : selected);
        }}
      >
        <Icon name="bag" size={18} />
        <span>{extraBag(kg > included ? kg : bagSizes[1])}</span>
        <Mark selected={kg > included} />
      </button>
      <div
        id={id}
        role="listbox"
        aria-label="Ek bagaj"
        aria-hidden={!open}
        className="fc-menu"
        onMouseDown={(event) => event.preventDefault()}
      >
        {bagSizes.map((size, index) => (
          <div
            key={size}
            id={id + index}
            role="option"
            aria-selected={size === kg}
            data-focused={cursor === index}
            onPointerMove={(event) => {
              if (event.pointerType === "mouse") setCursor(index);
            }}
            onClick={() => choose(index)}
          >
            <span className="fc-option-icon">
              <Icon name="bag" size={19} />
            </span>
            <span className="sv-size">
              {size > included ? extraBag(size) : "Ek bagaj yok"}
              <small>
                {size > included
                  ? `Toplam ${size} kg`
                  : `${included} kg bilete dahil`}
              </small>
            </span>
            {size === kg && (
              <span className="fc-check">
                <Icon name="check" size={16} />
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function describe(option, plan, need, money) {
  const service = (key) =>
    plan[key]
      ? {
          state: "free",
          value: "Ücretsiz",
          note: "Pakete dahil",
          lit: need[key],
        }
      : need[key]
        ? {
            state: "added",
            value: "+" + money(option.extras[key]),
            note: "Eklendi",
            lit: true,
          }
        : { state: "paid", value: money(option.extras[key]), note: "Ücretli" };
  return {
    bag: plan.extraKg
      ? {
          state: "added",
          value: "+" + money(plan.costs.bag),
          note: plan.extraKg + " kg ek bagaj",
          lit: true,
        }
      : {
          state: "included",
          value: plan.kg + " kg",
          note: "Ücretsiz",
          lit: need.kg > bagSizes[0],
        },
    seat: service("seat"),
    meal: service("meal"),
  };
}

function Service({ label, short, state, value, note, lit = false }) {
  const check = <Icon name="check" size={13} />;
  return (
    <td role="cell" data-label={label} data-short={short}>
      <span className="sv-service" data-state={state} data-lit={lit}>
        <b className={state === "free" ? "sv-free" : undefined}>
          {state === "free" && check}
          {value}
        </b>
        <small className={state === "included" ? "sv-free" : undefined}>
          {state === "included" && check}
          {note}
        </small>
      </span>
    </td>
  );
}

function Total({ plan, base, scale, label, money, plain }) {
  return (
    <span className="sv-total">
      <b>{money(plan.total)}</b>
      {scale && (
        <span className="sv-bar" aria-hidden="true">
          <i style={{ width: (plan.ticket / scale) * 100 + "%" }} />
          {plan.added > 0 && (
            <i style={{ width: (plan.added / scale) * 100 + "%" }} />
          )}
        </span>
      )}
      <small>
        {plan.added ? (
          <>
            {plain(plan.ticket)} + {plain(plan.added)} ek
            <span className="sv-wide"> hizmet</span>
          </>
        ) : base && base.total > plan.total ? (
          <>
            <s>{money(base.total)}</s> yerine
          </>
        ) : (
          label
        )}
      </small>
    </span>
  );
}

function Option({
  row,
  need,
  open,
  toggle,
  best,
  scale,
  money,
  plain,
  anchor,
}) {
  const { plans, best: plan } = row;
  const [base] = plans;
  const cells = (quote) => {
    const cell = describe(row, quote, need, money);
    return (
      <>
        <Service label={headers[1]} {...cell.bag} />
        <Service label={headers[2]} short="Koltuk" {...cell.seat} />
        <Service label={headers[3]} {...cell.meal} />
      </>
    );
  };
  const duration = `${Math.floor(row.duration / 60)} sa ${row.duration % 60} dk`;
  return (
    <tbody
      role="rowgroup"
      className="sv-option"
      data-open={open}
      data-best={best}
      ref={anchor}
    >
      <tr role="row" className="sv-main" onClick={toggle}>
        <th role="rowheader" scope="row" className="sv-brand">
          <img src={row.logo} width="25" height="19" alt="" />
          <span>
            <b>{row.name}</b>
            <span className="sv-package" data-upgraded={plan !== base}>
              {plan !== base && <Icon name="arrow" size={12} />}
              {plan.name} <span className="sv-wide">paketi</span>
            </span>
          </span>
        </th>
        {cells(plan)}
        <td role="cell" className="sv-stops">
          <b>{row.stops ? row.stops + " aktarma" : "Direkt"}</b>
          <small>
            {row.stops ? row.via + ", " : ""}
            {duration}
          </small>
        </td>
        <td role="cell" className="sv-sum">
          <Total
            plan={plan}
            base={base}
            scale={scale}
            label="Bilet fiyatı"
            money={money}
            plain={plain}
          />
        </td>
        <td role="cell" className="sv-action">
          <button type="button" className="sv-toggle" aria-expanded={open}>
            <span className="tw-sr-only">{row.name} </span>
            <span>Paketler</span>
            <Icon name="down" size={16} />
          </button>
        </td>
      </tr>
      {plans.map((quote) => (
        <tr
          role="row"
          className="sv-plan"
          key={quote.name}
          hidden={!open}
          data-current={quote === plan}
        >
          <th role="rowheader" scope="row">
            {quote.name}
            {quote === plan && <span className="sv-tag">En uygun</span>}
          </th>
          {cells(quote)}
          <td role="cell" className="sv-stops" />
          <td role="cell" className="sv-sum">
            <Total
              plan={quote}
              label="Paket fiyatı"
              money={money}
              plain={plain}
            />
          </td>
          <td role="cell" className="sv-action" />
        </tr>
      ))}
      <tr role="row" className="sv-foot" hidden={!open}>
        <td role="cell" colSpan={headers.length + 1}>
          <dl>
            <div>
              <dt>Standart koltuk seçimi</dt>
              <dd>{money(row.extras.seat)}</dd>
            </div>
            <div>
              <dt>{bagStep} kg ek bagaj</dt>
              <dd>{money(row.extras.bag)}</dd>
            </div>
            <div>
              <dt>İkram</dt>
              <dd>{row.extras.meal ? money(row.extras.meal) : "Ücretsiz"}</dd>
            </div>
          </dl>
          <a href={flightsLink(row)}>
            {row.stops
              ? `${row.via} aktarmalı uçuşları ara`
              : `${row.name} uçuşlarını gör`}
            <Icon name="arrow" size={16} />
          </a>
        </td>
      </tr>
    </tbody>
  );
}

// Follow-up questions, each closed until it is asked for.
function Questions() {
  const id = useId();
  const [open, setOpen] = useState(() => new Set());

  function toggle(index) {
    setOpen((open) => {
      const next = new Set(open);
      if (!next.delete(index)) next.add(index);
      return next;
    });
  }

  return (
    <div className="sv-faq">
      {serviceQuestions.map(([question, answer], index) => (
        <div className="sv-qa" key={question} data-open={open.has(index)}>
          <h3>
            <button
              type="button"
              aria-expanded={open.has(index)}
              aria-controls={id + index}
              onClick={() => toggle(index)}
            >
              <Icon name="down" size={16} />
              <span>{question}</span>
            </button>
          </h3>
          <div className="sv-answer" id={id + index}>
            <div>
              <p>{answer}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function FlightServices() {
  const unit = useContext(Currency);
  const [need, setNeed] = useState({
    kg: bagSizes[0],
    seat: false,
    meal: false,
  });
  const [open, setOpen] = useState(null);
  const labels = useId();
  const amount = new Intl.NumberFormat("tr-TR", {
    maximumFractionDigits: unit === "TL" ? 0 : 2,
  });
  const plain = (value) => amount.format(convert(value, unit));
  const money = (value) => plain(value) + " " + unit;

  const rows = compareServices(need);
  const [cheapest] = rows;
  const scale = Math.max(...rows.map((row) => row.best.total));
  const anchor = useRankMotion(rows.map((row) => row.id).join());
  const chosen = list.format(
    [
      need.kg > bagSizes[0] && need.kg + " kg bagaj",
      need.seat && "koltuk seçimi",
      need.meal && "ikram",
    ].filter(Boolean),
  );

  return (
    <FareSection
      id="ucus-servisleri"
      className="flight-services"
      labelledBy="services-heading"
    >
      <h2 className="fare-subheading" id="services-heading">
        İstanbul - Antalya Uçuşlarında Sunulan Servisler Nelerdir?
      </h2>
      <div className="fc-copy">
        <p>
          İstanbul - Antalya uçuşlarında bagaj hakkı, koltuk seçimi ve uçak içi
          ikramlar hava yoluna ve bilet paketine göre değişiyor.
        </p>
        <ul>
          <li>
            <strong>Türk Hava Yolları</strong>: EcoFly paketinde 15 kg bagaj ve
            ikram ücretsiz, koltuk seçimi ücretli.
          </li>
          <li>
            <strong>Pegasus</strong>: Eko paketinde 15 kg bagaj dahil, koltuk
            seçimi ve ikram ücretli.
          </li>
          <li>
            <strong>AJet</strong>: Basic paketinde 15 kg bagaj dahil, koltuk
            seçimi ve ikram ücretli.
          </li>
          <li>
            <strong>SunExpress</strong>: SunValue paketinde 15 kg bagaj dahil,
            koltuk seçimi ve ikram ücretli.
          </li>
        </ul>
        <p>
          Standart koltuk seçimi bilet fiyatını ortalama{" "}
          <strong>180-350 TL</strong>, 5 kg ek bagaj <strong>300-500 TL</strong>
          , yiyecek ve içecekler ise <strong>150-300 TL</strong> artırabiliyor.
          Birden fazla ek hizmete ihtiyaç duyuyorsanız üst paketleri tercih
          etmek daha ekonomik olabilir.
        </p>
      </div>
      <div className="fc sv-compare">
        <div className="sv-tools">
          <span id={labels}>Toplam fiyata ekle</span>
          <div className="sv-adds" role="group" aria-labelledby={labels}>
            <BagPicker
              kg={need.kg}
              onChange={(kg) => setNeed((need) => ({ ...need, kg }))}
            />
            {Object.entries(extras).map(([key, [title, icon]]) => (
              <button
                type="button"
                className="sv-add"
                key={key}
                aria-pressed={need[key]}
                data-selected={need[key]}
                onClick={() =>
                  setNeed((need) => ({ ...need, [key]: !need[key] }))
                }
              >
                <Icon name={icon} size={18} />
                <span>{title}</span>
                <Mark selected={need[key]} />
              </button>
            ))}
          </div>
        </div>
        <div className="sv-board">
          <div className="sv-summary">
            <p aria-live="polite">
              {chosen
                ? chosen[0].toLocaleUpperCase("tr") +
                  chosen.slice(1) +
                  " için en uygun toplam "
                : "En düşük bilet fiyatı "}
              <b>
                {cheapest.name} {cheapest.best.name}
              </b>{" "}
              paketinde: <b>{money(cheapest.best.total)}</b>. {bagSizes[0]} kg
              bagaj her bilette ücretsiz.
            </p>
            <div className="sv-legend" aria-hidden="true">
              <span>Bilet</span>
              <span>Ek hizmet</span>
            </div>
          </div>
          <table className="sv-table" role="table">
            <caption className="tw-sr-only">
              İstanbul - Antalya uçuşlarında havayolu ve pakete göre bagaj
              hakkı, koltuk seçimi ve ikram ücretleri
            </caption>
            <thead role="rowgroup">
              <tr role="row">
                {headers.map((title) => (
                  <th role="columnheader" scope="col" key={title}>
                    {title}
                  </th>
                ))}
                <th role="columnheader" scope="col">
                  <span className="tw-sr-only">Paketler</span>
                </th>
              </tr>
            </thead>
            {rows.map((row, index) => (
              <Option
                key={row.id}
                row={row}
                need={need}
                open={open === row.id}
                toggle={() =>
                  setOpen((open) => (open === row.id ? null : row.id))
                }
                best={index === 0}
                scale={scale}
                money={money}
                plain={plain}
                anchor={anchor(row.id)}
              />
            ))}
          </table>
        </div>
      </div>
      <div className="fc-info">
        <Icon name="info" size={16} />
        <span>
          İhtiyacınız olan ek hizmetleri ekleyin, her havayolunun toplam fiyatı
          buna göre güncellensin; böylece uçuşları yalnızca bilet fiyatına göre
          değil, ödeyeceğiniz gerçek tutara göre karşılaştırın.
        </span>
      </div>
      <Questions />
    </FareSection>
  );
}
