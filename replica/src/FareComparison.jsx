import {
  useContext,
  useEffect,
  useLayoutEffect,
  useId,
  useRef,
  useState,
} from "react";
import { convert, Currency } from "./Money";
import {
  airlines,
  airports,
  compareFares,
  initialFilters,
} from "./monthlyFares";
import "./fareComparison.css";

const monthNames =
  "Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık".split(
    " ",
  );
const metrics = {
  low: "En düşük fiyat",
  average: "Ortalama fiyat",
  high: "En yüksek fiyat",
};
const fields = {
  airline: [
    "Havayolu",
    Object.fromEntries(
      Object.entries(airlines).map(([code, a]) => [code, a.name]),
    ),
  ],
  airport: ["Kalkış havalimanı", airports],
  cabin: ["Uçuş sınıfı", { Ekonomi: "Ekonomi", Business: "Business" }],
  day: ["Uçuş günü", { weekday: "Hafta içi", weekend: "Hafta sonu" }],
};
const icons = {
  all: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  check: "m5 12 4 4 10-10",
  weekend:
    "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
  business:
    "M3 9a2 2 0 0 1 4 0v5h10V9a2 2 0 0 1 4 0v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM5 7V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v1M6 18v3m12-3v3",
  table: "M3 4h18v16H3zM3 9h18M3 14.5h18M10 9v11",
  chart: "M3 3v17h18M6.5 14.5l5-5 3.5 3.5 6-7M16 6h5v5",
  airline:
    "M21 3c-1-1-3-.5-4 0l-5.4 5.3-8-.9L2 9l6.8 3.4-3.2 4.4-3-.1-1 1 3.8 1.4L7 23l1-1-.1-3 4.3-3.5 3.6 6.6 1.5-1.6-.9-8L21 7c1-1.5 1-3 0-4Z",
  airport:
    "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  cabin:
    "M7 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM4.5 9l2 7a3 3 0 0 0 3 2h8M9 9l1.4 5h7a2 2 0 0 1 2 1.4l1.6 5.1M13 18v3.5M9 21.5h8",
  day: "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm2-3v6m10-6v6M3 11h18M8 15h.1m4 0h.1m4 0h.1",
  down: "m6 9 6 6 6-6",
  reset: "M3 4v6h6M3 10a9 9 0 1 1 1.2 7",
  info: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-10-1v5m0-9v.3",
  arrow: "M3 12h18m-6-6 6 6-6 6",
  tag: "M3 4v8l9 9 9-9-9-9H4a1 1 0 0 0-1 1ZM8 8h.1",
};
function Icon({ name, size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={icons[name]} />
    </svg>
  );
}

const allLabels = {
  airline: "Tüm havayolları",
  airport: "Tüm havalimanları",
  cabin: "Tüm sınıflar",
  day: "Tüm günler",
};

function FarePicker({ field, value, onChange }) {
  const [title, options] = fields[field];
  const choices = [["", allLabels[field]], ...Object.entries(options)];
  const id = useId();
  const container = useRef(null);
  const menu = useRef(null);
  const search = useRef({ text: "", time: 0 });
  const [cursor, setCursor] = useState(null);
  const open = cursor !== null;
  const selected = choices.findIndex(([key]) => key === value);

  function close() {
    setCursor(null);
    search.current.text = "";
  }
  function choose(index) {
    onChange(choices[index][0]);
    close();
  }

  useLayoutEffect(() => {
    if (!open) return;
    const root = container.current;
    const list = menu.current;
    function position() {
      const rect = root.getBoundingClientRect();
      const below = window.innerHeight - rect.bottom - 18;
      const above = rect.top - 18;
      const up = below < list.scrollHeight + 2 && above > below;
      list.toggleAttribute("data-above", up);
      list.style.maxHeight = Math.max(80, up ? above : below) + "px";
    }
    function outside(event) {
      if (!root.contains(event.target)) close();
    }
    position();
    document.addEventListener("pointerdown", outside, true);
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, true);
    return () => {
      document.removeEventListener("pointerdown", outside, true);
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position, true);
    };
  }, [open]);

  useLayoutEffect(() => {
    if (!open) return;
    const list = menu.current;
    const option = list.children[cursor];
    const bottom = option.offsetTop + option.offsetHeight;
    if (option.offsetTop < list.scrollTop) list.scrollTop = option.offsetTop;
    if (bottom > list.scrollTop + list.clientHeight)
      list.scrollTop = bottom - list.clientHeight;
  }, [cursor, open]);

  function handleKey(event) {
    const { key } = event;
    if (key === "Tab") {
      close();
      return;
    }
    if (key === "Escape") {
      if (!open) return;
      event.stopPropagation();
      close();
    } else if (key === "Enter" || key === " ") {
      if (open) choose(cursor);
      else setCursor(selected);
    } else if (key === "ArrowDown" || key === "ArrowUp") {
      const step = key === "ArrowDown" ? 1 : -1;
      setCursor(
        open ? (cursor + step + choices.length) % choices.length : selected,
      );
    } else if (key === "Home" || key === "End") {
      setCursor(key === "Home" ? 0 : choices.length - 1);
    } else if (
      key.length === 1 &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey
    ) {
      const now = Date.now();
      const previous = search.current;
      const text =
        (now - previous.time < 700 ? previous.text : "") +
        key.toLocaleLowerCase("tr");
      search.current = { text, time: now };
      const match = choices.findIndex(([, name]) =>
        name.toLocaleLowerCase("tr").startsWith(text),
      );
      if (match >= 0) setCursor(match);
    } else return;
    event.preventDefault();
  }

  return (
    <div
      className="fc-field"
      ref={container}
      data-active={!!value}
      data-open={open}
    >
      <div className="fc-face">
        <Icon name={field} />
        <span>{title}</span>
        <button
          type="button"
          className="fc-trigger"
          role="combobox"
          aria-label={title}
          aria-expanded={open}
          aria-controls={id}
          aria-activedescendant={open ? id + "-" + cursor : undefined}
          onKeyDown={handleKey}
          onBlur={close}
          onClick={(event) => {
            event.currentTarget.focus({ preventScroll: true });
            if (open) close();
            else setCursor(selected);
          }}
        >
          {options[value] || "Tümü"}
        </button>
        <Icon name="down" size={16} />
      </div>
      <div
        id={id}
        ref={menu}
        role="listbox"
        aria-label={title}
        aria-hidden={!open}
        className="fc-menu"
        onMouseDown={(event) => event.preventDefault()}
      >
        {choices.map(([key, name], index) => (
          <div
            key={key}
            id={id + "-" + index}
            role="option"
            aria-selected={key === value}
            data-focused={cursor === index}
            onPointerMove={(event) => {
              if (event.pointerType === "mouse") setCursor(index);
            }}
            onClick={() => choose(index)}
          >
            <span className="fc-option-icon">
              {field === "airline" && key ? (
                <img src={airlines[key].logo} width="23" height="23" alt="" />
              ) : (
                <Icon
                  name={
                    !key
                      ? "all"
                      : key === "Business"
                        ? "business"
                        : key === "weekend"
                          ? "weekend"
                          : field
                  }
                  size={19}
                />
              )}
            </span>
            {name}
            {key === value && (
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

function FareFilters({ filters, onChange, reset }) {
  return (
    <div className="fc-filters">
      {Object.keys(fields).map((key) => (
        <FarePicker
          key={key}
          field={key}
          value={filters[key]}
          onChange={(value) => onChange({ ...filters, [key]: value })}
        />
      ))}
      <button
        className="fc-reset"
        type="button"
        disabled={!Object.values(filters).some(Boolean)}
        onClick={reset}
        aria-label="Filtreleri sıfırla"
      >
        <Icon name="reset" size={17} /> Sıfırla
      </button>
    </div>
  );
}

function dateText({ year, month }, day) {
  return new Date(year, month - 1, day).toLocaleDateString("tr-TR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}
function monthText(row) {
  return monthNames[row.month - 1] + " " + row.year;
}

function FareTicket({ row, best, metric, format, periodAverage }) {
  const offer = metric === "low" ? row.cheapest : row.highest;
  const delta = Math.round((row.average / periodAverage - 1) * 100);
  return (
    <div className="fc-ticket">
      <div className="fc-ticket-header">
        <strong>{monthText(row)}</strong>
        {best && (
          <span>
            <Icon name="tag" size={14} />
            {metric === "high" ? "En pahalı ay" : "En uygun ay"}
          </span>
        )}
      </div>
      <div className="fc-highlight">
        <span>{metrics[metric]}</span>
        <strong>{format(row[metric])}</strong>
        {metric === "average" ? (
          <div className="fc-variance">
            <div>6 aylık ortalama {format(periodAverage)}</div>
            {delta === 0
              ? "Dönem ortalamasıyla aynı"
              : `Ortalamadan %${Math.abs(delta)} ${delta < 0 ? "daha düşük" : "daha yüksek"}`}
          </div>
        ) : (
          <>
            <div className="fc-date">
              <Icon name="day" size={16} />
              {dateText(row, metric === "low" ? offer.lowDay : offer.highDay)}
              <span>{offer.cabin}</span>
            </div>
            <div className="fc-flight">
              <img src={airlines[offer.airline].logo} alt="" />
              {airlines[offer.airline].name}
              <span>
                {offer.airport}
                <Icon name="arrow" size={14} />
                AYT
              </span>
            </div>
          </>
        )}
      </div>
      <div className="fc-others">
        {Object.entries(metrics)
          .filter(([key]) => key !== metric)
          .map(([key, label]) => (
            <div key={key}>
              <span>{label}</span>
              <strong>{format(row[key])}</strong>
            </div>
          ))}
      </div>
    </div>
  );
}

// Use even, rounded steps and reserve space above the highest point for its label.
function scaleFor(values) {
  const min = Math.min(...values),
    max = Math.max(...values);
  const rough = Math.max(max - min, max * 0.12) / 4;
  const base = 10 ** Math.floor(Math.log10(rough));
  const step =
    [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((n) => n * base >= rough) * base;
  const start = Math.max(0, Math.floor((min - step * 0.25) / step) * step);
  const intervals = Math.max(3, Math.ceil((max - start) / step));
  return {
    ticks: Array.from({ length: intervals + 1 }, (_, i) => start + i * step),
    position: (v) => 100 - (100 * (v - start)) / (intervals * step),
  };
}

// Cubic Hermite interpolation with zero slope at local extremes. The line
// stays within the two monthly prices on either side of each segment.
function trendPath(heights) {
  const width = 100 / (heights.length - 1);
  const slopes = heights.map((y, i) => {
    if (!i) return heights[1] - y;
    if (i === heights.length - 1) return y - heights[i - 1];
    const left = y - heights[i - 1],
      right = heights[i + 1] - y;
    return left * right > 0 ? (2 * left * right) / (left + right) : 0;
  });
  return heights.reduce(
    (path, y, i) =>
      !i
        ? `M0 ${y}`
        : path +
          ` C${(i - 2 / 3) * width} ${heights[i - 1] + slopes[i - 1] / 3} ${(i - 1 / 3) * width} ${y - slopes[i] / 3} ${i * width} ${y}`,
    "",
  );
}

function FareChart({ rows, metric, format, unit }) {
  const fillId = useId();
  const values = rows.map((row) => convert(row[metric], unit));
  const { ticks, position } = scaleFor(values);
  const heights = values.map(position);
  const path = trendPath(heights);
  const prices = rows.map((row) => row[metric]);
  const extreme = metric === "high" ? Math.max(...prices) : Math.min(...prices);
  const [selected, select] = useState(() => prices.indexOf(extreme));
  const [hover, setHover] = useState(null);
  const current = hover ?? selected;
  const item = rows[current];
  const best = item[metric] === extreme;
  const average = rows.reduce((sum, row) => sum + row.average, 0) / rows.length;
  function move(e, index) {
    const next = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: rows.length - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const target = (next + rows.length) % rows.length;
    e.currentTarget.parentElement.children[target].focus({
      preventScroll: true,
    });
  }
  return (
    <>
      <div
        className="fc-plot"
        data-currency={unit}
        data-long={prices.some((v) => format(v).length > 10)}
      >
        <div className="fc-axis" aria-hidden="true">
          {ticks.map((tick) => (
            <span key={tick} style={{ top: position(tick) + "%" }}>
              {tick.toLocaleString("tr-TR", { maximumFractionDigits: 2 })}{" "}
              {unit}
            </span>
          ))}
        </div>
        <div className="fc-grid">
          {ticks.map((tick) => (
            <div
              key={tick}
              className="fc-guide"
              style={{ top: position(tick) + "%" }}
            />
          ))}
          <div className="fc-line">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id={fillId} x1="0" x2="0" y1="0" y2="1">
                  <stop stopColor="#008cff" stopOpacity=".21" />
                  <stop offset="1" stopColor="#008cff" stopOpacity=".015" />
                </linearGradient>
              </defs>
              <path d={path + " L100 100 H0Z"} fill={`url(#${fillId})`} />
              <path
                d={path}
                fill="none"
                stroke="#0085f2"
                strokeWidth="3"
                vectorEffect="non-scaling-stroke"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div
            className="fc-points"
            role="group"
            aria-label={metrics[metric]}
            onPointerLeave={() => setHover(null)}
          >
            {rows.map((row, i) => (
              <button
                type="button"
                key={row.month}
                aria-label={`${monthText(row)}, ${metrics[metric]} ${format(row[metric])}`}
                tabIndex={selected === i ? 0 : -1}
                aria-pressed={selected === i}
                data-current={current === i}
                style={{ "--point": heights[i] + "%" }}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setHover(i);
                }}
                onFocus={() => {
                  setHover(null);
                  select(i);
                }}
                onClick={() => {
                  setHover(null);
                  select(i);
                }}
                onKeyDown={(e) => move(e, i)}
              >
                <span className="fc-dot" />
                <span className="fc-value">{format(row[metric])}</span>
                <span className="fc-month">{monthNames[row.month - 1]}</span>
                <span className="fc-short">
                  {monthNames[row.month - 1].slice(0, 3)}
                  {unit === "TL" && (
                    <span>{row[metric].toLocaleString("tr-TR")}</span>
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="fc-detail" aria-live="polite" aria-atomic="true">
        <FareTicket
          row={item}
          best={best}
          metric={metric}
          format={format}
          periodAverage={average}
        />
      </div>
    </>
  );
}

function FareTable({ periods, format, unit }) {
  const best = periods.next.reduce((a, b) => (a.average <= b.average ? a : b));
  const groups = [
    { label: "2026 gerçekleşen", rows: periods.past },
    {
      label: "2026 beklenen",
      rows: periods.next.filter((row) => row.year === 2026),
    },
    {
      label: "2027 beklenen",
      rows: periods.next.filter((row) => row.year === 2027),
    },
  ];
  return (
    <div className="fc-table">
      <p aria-live="polite">
        Önümüzdeki 6 ayda en uygun ay <strong>{monthText(best)}</strong>,
        ortalama bilet fiyatı <strong>{format(best.average)}</strong>.
      </p>
      <div className="fc-table-wrap">
        <table
          aria-label={`İstanbul - Antalya aylık bilet fiyatları (${unit})`}
        >
          <thead>
            <tr>
              <th scope="col">
                Ay<span className="fc-table-unit"> ({unit})</span>
              </th>
              <th scope="col">Ortalama</th>
              <th scope="col">En düşük</th>
              <th scope="col">En yüksek</th>
            </tr>
          </thead>
          {groups.map(({ label, rows }) => (
            <tbody key={label}>
              <tr className="fc-group">
                <th scope="rowgroup" colSpan={4}>
                  {label}
                </th>
              </tr>
              {rows.map((row) => (
                <tr
                  key={row.month}
                  className={best === row ? "fc-best" : undefined}
                >
                  <th scope="row">
                    {monthNames[row.month - 1]}
                    {best === row && (
                      <span className="fc-best-tag">En uygun</span>
                    )}
                  </th>
                  {["average", "low", "high"].map((key) => (
                    <td key={key}>
                      {format(row[key], false)}
                      <span className="fc-cell-unit"> {unit}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </div>
  );
}

export default function FareComparison() {
  const section = useRef(null);
  useEffect(() => {
    const element = section.current;
    if (location.hash === "#" + element.id) element.scrollIntoView();
    // Keep the site's floating scroll control clear of the last month on phones.
    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute("data-in-view", entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const [tableView, setTableView] = useState(false);
  const [period, setPeriod] = useState("next");
  const [filters, setFilters] = useState(initialFilters);
  const [metric, setMetric] = useState("low");
  const unit = useContext(Currency);
  const amount = new Intl.NumberFormat("tr-TR", {
    maximumFractionDigits: unit === "TL" ? 0 : 2,
  });
  const format = (value, withUnit = true) =>
    amount.format(convert(value, unit)) + (withUnit ? " " + unit : "");
  const periods = {
    past: compareFares("past", filters),
    next: compareFares("next", filters),
  };
  const rows = periods[period];
  const metricGroup = useId();
  function reset() {
    setFilters(initialFilters);
  }
  const range =
    period === "past"
      ? "Haziran – Kasım 2026"
      : "25 Aralık 2026 – 31 Mayıs 2027";
  return (
    <section
      ref={section}
      id="fiyat-karsilastirma"
      className="col-md-12 fc"
      aria-labelledby="fc-heading"
    >
      <h2 id="fc-heading">İstanbul'dan Antalya'ya Uçak Bileti Ne Kadar?</h2>
      <div className="fc-copy">
        <p>
          İstanbul'dan Antalya'ya tek yön uçak bileti fiyatları genellikle 1.500
          TL ile 3.500 TL arasında değişiyor. Ortalama bilet fiyatı kışın 1.650
          TL, ilkbaharda 2.100 TL, yazın 3.050 TL ve sonbaharda 2.000 TL
          seviyesinde. Hafta içi uçuşlarda ortalama fiyat 2.000 TL iken hafta
          sonu 2.700 TL'ye yükseliyor.
        </p>
        <p>
          Son 6 ayda en ucuz bilet 1.090 TL, en pahalı bilet ise 5.990 TL oldu.
          Önümüzdeki 6 ayda en düşük fiyatın 9 Şubat 2027'de 1.150 TL, en yüksek
          fiyatın ise 15 Mayıs 2027'de 6.250 TL olması bekleniyor.
        </p>
        <p>
          Havayollarına göre ortalama bilet fiyatları Türk Hava Yolları'nda
          2.650 TL, Pegasus'ta 2.100 TL, Sunexpress'te 1.950 TL ve AJet'te 1.850
          TL.
        </p>
      </div>
      <div className="fc-panel">
        <div className="fc-top">
          <h3>
            <Icon name={tableView ? "table" : "chart"} size={23} />
            Aylık fiyat değişimi
          </h3>
          <div className="fc-controls">
            {!tableView && (
              <div role="group" aria-label="Fiyat dönemi" className="fc-period">
                {["past", "next"].map((key) => (
                  <button
                    type="button"
                    key={key}
                    aria-pressed={period === key}
                    onClick={() => setPeriod(key)}
                  >
                    {key === "past" ? "Geçmiş 6 ay" : "Önümüzdeki 6 ay"}
                  </button>
                ))}
              </div>
            )}
            <div role="group" aria-label="Fiyat görünümü" className="fc-view">
              <button
                type="button"
                aria-pressed={!tableView}
                onClick={() => setTableView(false)}
              >
                <Icon name="chart" size={16} />
                Grafik
              </button>
              <button
                type="button"
                aria-pressed={tableView}
                onClick={() => setTableView(true)}
              >
                <Icon name="table" size={16} />
                Tablo
              </button>
            </div>
          </div>
        </div>
        <FareFilters filters={filters} onChange={setFilters} reset={reset} />
        {rows.length ? (
          <>
            {tableView && (
              <FareTable periods={periods} format={format} unit={unit} />
            )}
            <div className="fc-results" hidden={tableView}>
              <div className="fc-options">
                <div
                  className="fc-metrics"
                  role="radiogroup"
                  aria-label="Fiyat türü"
                >
                  {Object.entries(metrics).map(([key, title]) => (
                    <label key={key}>
                      <input
                        type="radio"
                        name={metricGroup}
                        value={key}
                        checked={key === metric}
                        onChange={() => setMetric(key)}
                      />
                      {title}
                    </label>
                  ))}
                </div>
                <span>{range}</span>
              </div>
              <FareChart
                key={period + metric + JSON.stringify(filters)}
                rows={rows}
                metric={metric}
                format={format}
                unit={unit}
              />
            </div>
          </>
        ) : (
          <div role="status" className="fc-empty">
            <Icon name="airline" size={30} />
            <strong>Bu filtrelerle eşleşen uçuş bulunamadı.</strong>
            <span>
              {filters.cabin === "Business"
                ? "Business sınıfı için İstanbul Havalimanı (IST) ve Türk Hava Yolları’nı seçin."
                : "Seçtiğiniz havayolu için diğer kalkış havalimanını deneyin."}
            </span>
            <button type="button" onClick={reset}>
              Filtreleri sıfırla
            </button>
          </div>
        )}
      </div>
      <div className="fc-info">
        <Icon name="info" size={16} />
        Havayolu, havalimanı ve uçuş sınıfı filtrelerini kullanarak İstanbul -
        Antalya uçak bileti fiyatlarını aylara göre karşılaştırın.
      </div>
    </section>
  );
}
