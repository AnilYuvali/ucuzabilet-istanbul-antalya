import { useState } from "react";
export const today = new Date();
today.setHours(0, 0, 0, 0);
export const offset = (d, n) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const pad = (n) => String(n).padStart(2, "0");
export const stamp = (d) =>
  d ? [pad(d.getDate()), pad(d.getMonth() + 1), d.getFullYear()].join(".") : "";
const format = (d, options) => d.toLocaleDateString("tr-TR", options);
const months =
  "Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık".split(
    " ",
  );
const weekdays = "Pt Sa Ça Pe Cu Ct Pz".split(" ");
export const pairs = {
  whereDepartDate: "whereBackDate",
  busDate: "busReturnDate",
  searchCheckInDate: "searchCheckOutDate",
  pickUpDate: "dropOffDate",
  transferDepartureDate: "transferReturnDate",
};
export function Trigger({ id, value, open, clear }) {
  let flight = id.startsWith("where"),
    hotel = id.startsWith("search");
  return (
    <>
      <button
        type="button"
        className="ui-datepicker-trigger"
        onClick={(e) => open(e.currentTarget)}
      >
        {value ? (
          <table className={flight ? "" : "hotelDateTable"}>
            <tbody>
              <tr>
                <td className="tdday">{pad(value.getDate())}</td>
                <td>
                  {format(value, { month: "short", year: "numeric" })}
                  {!flight && <div>{format(value, { weekday: "long" })}</div>}
                </td>
              </tr>
            </tbody>
          </table>
        ) : hotel ? (
          id === "searchCheckInDate" ? (
            "Giriş Tarihi"
          ) : (
            "Çıkış Tarihi"
          )
        ) : (
          <table className="back-tb">
            <tbody>
              <tr>
                <td className="tdday">
                  <i className="addDatePlus">+</i>
                </td>
                <td className="tdtext">Dönüş Ekle</td>
              </tr>
            </tbody>
          </table>
        )}
      </button>
      {value &&
        ["whereBackDate", "busReturnDate", "transferReturnDate"].includes(
          id,
        ) && (
          <div
            className="back-close"
            role="button"
            aria-label="Dönüşü kaldır"
            onClick={clear}
          >
            <i>x</i>
          </div>
        )}
    </>
  );
}
function holiday(d) {
  const date = stamp(d);
  if (date.startsWith("01.01")) return "Yılbaşı";
  if (d >= new Date(2027, 0, 25) && d <= new Date(2027, 1, 5))
    return "Sömestr Tatili";
  return {
    23.04: "Ulusal Egemenlik ve Çocuk Bayramı",
    "01.05": "Emek ve Dayanışma Günü",
    19.05: "Atatürk’ü Anma, Gençlik ve Spor Bayramı",
    15.07: "Demokrasi ve Milli Birlik Günü",
    30.08: "Zafer Bayramı",
    "29.10": "Cumhuriyet Bayramı",
  }[date.slice(0, 5)];
}
export function Calendar({ id, anchor, values, choose, close }) {
  const first = Object.keys(pairs).find((key) => pairs[key] === id);
  let min =
    first && values[first]
      ? offset(values[first], +(id === "searchCheckOutDate"))
      : today;
  const selected = values[id] || min;
  const [start, setStart] = useState(
    () => new Date(selected.getFullYear(), selected.getMonth(), 1),
  );
  const multi = innerWidth > 735;
  const prev = start <= min,
    next = start >= offset(today, 350);
  const notices = new Set();
  if (!multi && start.getMonth() === 11) notices.add("01 Ocak Yılbaşı");
  function nav(dir) {
    let back = dir === -1,
      disabled = back ? prev : next;
    return (
      <a
        role="button"
        tabIndex="0"
        className={
          "ui-datepicker-" +
          (back ? "prev" : "next") +
          " ui-corner-all" +
          (disabled ? " ui-state-disabled" : "")
        }
        aria-label={back ? "Önceki ay" : "Sonraki ay"}
        onClick={() =>
          !disabled &&
          setStart(new Date(start.getFullYear(), start.getMonth() + dir, 1))
        }
      >
        <span
          className={"ui-icon ui-icon-circle-triangle-" + (back ? "w" : "e")}
        >
          {back ? "geri" : "ileri"}
        </span>
      </a>
    );
  }
  function month(i) {
    const m = new Date(start.getFullYear(), start.getMonth() + i, 1),
      year = m.getFullYear(),
      num = m.getMonth(),
      lead = (m.getDay() + 6) % 7;
    const count = new Date(year, num + 1, 0).getDate();
    let rows = [];
    for (let week = 0; week < Math.ceil((count + lead) / 7); week++) {
      rows.push(
        <tr key={week}>
          {weekdays.map((day, n) => {
            let number = week * 7 + n - lead + 1,
              d = new Date(year, num, number),
              outside = number < 1 || number > count;
            const disabled = outside || d < min || d > offset(today, 365),
              now = +d === +today,
              current = +d === +selected && !disabled;
            const special = !outside && holiday(d);
            if (special)
              notices.add(
                special === "Sömestr Tatili"
                  ? "25 Ocak - 05 Şubat Sömestr Tatili"
                  : pad(number) + " " + months[num] + " " + special,
              );
            return (
              <td
                key={day}
                title={special || undefined}
                className={[
                  n >= 5 ? "ui-datepicker-week-end" : "",
                  outside ? "ui-datepicker-other-month" : "",
                  disabled
                    ? "ui-datepicker-unselectable ui-state-disabled"
                    : "",
                  current ? "ui-datepicker-current-day" : "",
                  now ? "ui-datepicker-today" : "",
                  special ? "special-day" : "",
                ].join(" ")}
              >
                {outside ? (
                  "\u00a0"
                ) : disabled ? (
                  <span className="ui-state-default">{number}</span>
                ) : (
                  <a
                    href="#"
                    data-date={number}
                    className={
                      "ui-state-default" +
                      (now ? " ui-state-highlight" : "") +
                      (current ? " ui-state-active" : "")
                    }
                    onClick={(e) => {
                      e.preventDefault();
                      choose(d);
                    }}
                  >
                    {number}
                  </a>
                )}
              </td>
            );
          })}
        </tr>,
      );
    }
    return (
      <div
        key={i}
        className={
          multi
            ? "ui-datepicker-group ui-datepicker-group-" +
              (i ? "last" : "first")
            : "tw-contents"
        }
      >
        <div
          className={
            "ui-datepicker-header ui-widget-header ui-helper-clearfix ui-corner-" +
            (!multi ? "all" : i ? "right" : "left")
          }
        >
          {!i && nav(-1)}
          {(!multi || i === 1) && nav(1)}
          <div className="ui-datepicker-title">
            <span className="ui-datepicker-month">{months[num]}</span>&nbsp;
            <span className="ui-datepicker-year">{year}</span>
          </div>
        </div>
        <table className="ui-datepicker-calendar">
          <thead>
            <tr>
              {weekdays.map((day, k) => (
                <th
                  key={day}
                  scope="col"
                  className={k > 4 ? "ui-datepicker-week-end" : ""}
                >
                  <span>{day}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>{rows}</tbody>
        </table>
      </div>
    );
  }
  const left = Math.max(8, Math.min(innerWidth - 485, anchor.left - 56));
  return (
    <div
      id="ui-datepicker-div"
      data-datepicker={id}
      className={
        "ui-datepicker ui-widget ui-widget-content ui-helper-clearfix ui-corner-all ui-datepicker-custom" +
        (multi ? " ui-datepicker-multi ui-datepicker-multi-2" : "")
      }
      style={{
        position: "absolute",
        display: "block",
        top: anchor.top,
        left,
        width: multi ? "34em" : undefined,
        "--dp-arrow-shift": anchor.left - 56 - left + "px",
      }}
    >
      {month(0)}
      {multi && month(1)}
      <div className="ui-datepicker-row-break" />
      <div className="ui-datepicker-buttonpane ui-widget-content">
        <button
          type="button"
          className="ui-datepicker-close ui-state-default ui-priority-primary ui-corner-all"
          onClick={close}
        >
          Uygula
        </button>
        <div className="ui-datepicker-row-break">
          {[...notices].map((t) => (
            <div className="languageDescriptionWrapper" key={t}>
              <div className="languageDescription">{t}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
