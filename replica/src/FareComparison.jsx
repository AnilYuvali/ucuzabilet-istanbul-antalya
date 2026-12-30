import { useContext, useId, useState } from "react";
import { convert, Currency } from "./Money";
import { airlines, compareFares, initialFilters } from "./monthlyFares";
import { FarePicker, Icon, fields } from "./FarePicker";
import FareSection from "./FareSection";

const monthNames =
  "Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık".split(
    " ",
  );
const metrics = {
  low: "En düşük fiyat",
  average: "Ortalama fiyat",
  high: "En yüksek fiyat",
};
function FareFilters({ filters, onChange }) {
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
  const range =
    period === "past"
      ? "Haziran – Kasım 2026"
      : "25 Aralık 2026 – 31 Mayıs 2027";
  return (
    <FareSection
      id="fiyat-karsilastirma"
      className="fc"
      labelledBy="fc-heading"
    >
      <div className="fc-intro">
        <h2 id="fc-heading" className="fc-heading">
          İstanbul'dan Antalya'ya Uçak Bileti Ne Kadar?
        </h2>
        <div className="fc-copy">
          <p>
            İstanbul'dan Antalya'ya tek yön uçak bileti fiyatları genellikle
            1.500&nbsp;TL ile 3.500&nbsp;TL arasında değişiyor. Ortalama bilet
            fiyatı kışın 1.650&nbsp;TL, ilkbaharda 2.100&nbsp;TL, yazın
            3.050&nbsp;TL ve sonbaharda 2.000&nbsp;TL seviyesinde. Hafta içi
            uçuşlarda ortalama fiyat 2.000&nbsp;TL iken hafta sonu
            2.700&nbsp;TL'ye yükseliyor.
          </p>
          <p>
            Son 6 ayda en ucuz bilet 1.090&nbsp;TL, en pahalı bilet ise
            5.990&nbsp;TL oldu. Önümüzdeki 6 ayda en düşük fiyatın 9 Şubat
            2027'de 1.150&nbsp;TL, en yüksek fiyatın ise 15 Mayıs 2027'de
            6.250&nbsp;TL olması bekleniyor.
          </p>
          <p>
            Havayollarına göre ortalama bilet fiyatları Türk Hava Yolları'nda
            2.650&nbsp;TL, Pegasus'ta 2.100&nbsp;TL, Sunexpress'te 1.950&nbsp;TL
            ve AJet'te 1.850&nbsp;TL.
          </p>
        </div>
      </div>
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
      <FareFilters filters={filters} onChange={setFilters} />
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
        </div>
      )}
      <div className="fc-info">
        <Icon name="info" size={16} />
        Havayolu, havalimanı ve uçuş sınıfı filtrelerini kullanarak İstanbul -
        Antalya uçak bileti fiyatlarını aylara göre karşılaştırın.
      </div>
    </FareSection>
  );
}
