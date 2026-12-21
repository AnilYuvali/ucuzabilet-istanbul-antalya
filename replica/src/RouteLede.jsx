import { useId, useLayoutEffect, useRef, useState } from "react";

const EASE = "cubic-bezier(0.3, 0.1, 0.1, 1)";
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
// Longer copy travels further, so it gets a little more time.
const pace = (distance) =>
  Math.round(Math.min(620, Math.max(360, 280 + distance * 0.8)));

/* The page heading with its intro copy, wrapped around the hero that follows.
   The copy is always in the document in full. Closed, it is clipped to two
   lines; opening it grows the block in normal flow, so the photo, the search
   module and everything after them move down by the same amount. */
export default function RouteLede({ heading, intro, children }) {
  const [open, setOpen] = useState(false);
  const hero = useRef(null),
    clip = useRef(null),
    text = useRef(null),
    from = useRef(null),
    motion = useRef([]);
  const id = useId();

  // Closed and full height of the copy at the current width.
  function sizes() {
    const rest = parseFloat(getComputedStyle(clip.current).lineHeight) * 2;
    return { rest, full: Math.max(rest, text.current.offsetHeight) };
  }

  function toggle() {
    const { rest, full } = sizes();
    // The height on screen right now, also when a previous run is cut short.
    const now = clip.current.getBoundingClientRect().height;
    const ms = pace(Math.abs((open ? rest : full) - now));
    hero.current.style.setProperty("--lede-ms", ms + "ms");
    from.current = { now, ms };
    setOpen(!open);
  }

  // How far the hero has been moved down. Its licence note uses this to stay
  // where it was, at the top, instead of riding into the copy.
  useLayoutEffect(() => {
    const set = () => {
      const { rest, full } = sizes();
      hero.current.style.setProperty(
        "--lede-grow",
        (open ? full - rest : 0) + "px",
      );
    };
    set();
    if (!open || !window.ResizeObserver) return;
    const watch = new ResizeObserver(set);
    watch.observe(text.current);
    return () => watch.disconnect();
  }, [open]);

  useLayoutEffect(() => {
    const start = from.current;
    from.current = null;
    if (!start) return;
    motion.current.forEach((run) => run.cancel());
    motion.current = [];
    const el = clip.current,
      { rest } = sizes(),
      end = el.getBoundingClientRect().height;
    if (calm() || !el.animate || Math.abs(end - start.now) < 1) return;
    const timing = { duration: start.ms, easing: EASE };
    const px = (n) => n + "px";
    motion.current = [
      el.animate([{ height: px(start.now) }, { height: px(end) }], timing),
    ];
    const note = hero.current.querySelector(".regulation-wrapper");
    if (note && getComputedStyle(note).position === "relative")
      motion.current.push(
        note.animate(
          [{ top: px(rest - start.now) }, { top: px(rest - end) }],
          timing,
        ),
      );
  }, [open]);

  return (
    <div className="route-hero" ref={hero}>
      <div className="route-lede" data-open={open}>
        <div className="container pageHeader">
          {heading}
          <div className="route-intro">
            <div
              id={id}
              ref={clip}
              className="route-intro__clip"
              onClick={() => {
                if (!open && !String(getSelection())) toggle();
              }}
            >
              <div className="route-intro__text" ref={text}>
                {intro}
              </div>
            </div>
            <button
              type="button"
              className="route-intro__toggle"
              aria-expanded={open}
              aria-controls={id}
              onClick={toggle}
            >
              <span className="route-intro__label">
                <span aria-hidden={open}>Devamını Gör</span>
                <span aria-hidden={!open}>Daha Az</span>
              </span>
              <svg
                className="route-intro__chevron"
                width="10"
                height="10"
                viewBox="0 0 10 10"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M1.5 3.5 5 7l3.5-3.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}
