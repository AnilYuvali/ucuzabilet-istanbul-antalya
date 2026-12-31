import { useId, useLayoutEffect, useRef, useState } from "react";
import { airlines, airports } from "./monthlyFares";

export const fields = {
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
  info: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-10-1v5m0-9v.3",
  arrow: "M3 12h18m-6-6 6 6-6 6",
  tag: "M3 4v8l9 9 9-9-9-9H4a1 1 0 0 0-1 1ZM8 8h.1",
  bag: "M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M5 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm4 3.5v6m6-6v6",
  cup: "M5 10h12v4a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5ZM17 11h1.5a2.5 2.5 0 0 1 0 5H16.6M8 3v3.5M11 3v3.5M14 3v3.5M4.5 22h13",
  plus: "M12 5v14M5 12h14",
  search: "m21 21-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
  close: "M6 6l12 12M18 6 6 18",
  swap: "M4 8h16m-4-4 4 4-4 4M20 16H4m4-4-4 4 4 4",
};
export function Icon({ name, size = 20 }) {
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

export function FarePicker({
  field,
  value,
  onChange,
  options = fields[field][1],
  title = fields[field][0],
  allowAll = true,
  renderOption,
}) {
  const choices = Object.entries(options);
  if (allowAll) choices.unshift(["", allLabels[field]]);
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
            {renderOption ? renderOption(key, name) : name}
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
