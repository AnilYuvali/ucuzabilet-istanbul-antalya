import { useEffect, useRef } from "react";
import "./fareComparison.css";

export default function FareSection({ id, className, labelledBy, children }) {
  const section = useRef(null);
  useEffect(() => {
    const element = section.current;
    if (location.hash === "#" + element.id) element.scrollIntoView();
    // Keep the site's floating scroll control clear of the panel content on phones.
    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute("data-in-view", entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={section}
      id={id}
      className={`col-md-12 fare-section ${className}`}
      aria-labelledby={labelledBy}
    >
      <div className="fc-panel">{children}</div>
    </section>
  );
}
