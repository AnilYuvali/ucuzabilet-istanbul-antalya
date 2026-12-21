import { Money } from "./Money";
import tickets from "./tickets.json";
const website = "https://www.ucuzabilet.com";
export default function Tickets({ table, mobile, visit }) {
  return (
    <tbody className={table === 0 ? "position-relative" : undefined}>
      {tickets[table].map((t, i) => {
        const route = (
          <>
            <span>{t.origin}</span>
            <span>{t.destination}</span>
            {mobile && t.break ? <br /> : "\u00a0"}
            <span>Uçak Bileti</span>
          </>
        );
        const other = table === 0 ? " unstretched-link" : "";
        const open = () => visit(website + t.url);
        return (
          <tr
            key={i}
            className="data-active"
            data-cursor={table ? "on" : undefined}
            onClick={(e) => {
              if (table && !e.target.closest("button,a")) open();
            }}
          >
            <td className="routeText pl-3" colSpan="1">
              {t.route ? (
                <a
                  href={website + t.route}
                  className={
                    (table ? "" : "stretched-link ") + "js-landing-link-check"
                  }
                  target="_blank"
                  rel="noopener"
                  title={t.title}
                >
                  {route}
                </a>
              ) : (
                route
              )}
            </td>
            <td className={"flight-date-area" + other}>
              {mobile ? t.short : t.date}
            </td>
            <td className={"airlineHover" + other}>
              <img
                className="mr-1"
                width="25"
                height="19"
                alt={t.airline}
                loading="lazy"
                src={t.logo}
              />
              <span className="airline-name">{t.airline}</span>
            </td>
            <td className={other}>
              <button onClick={open}>
                <span className="cheapest-row-price">
                  <Money amount={t.amount} />
                </span>
              </button>
            </td>
          </tr>
        );
      })}
      <tr className="no-data" hidden>
        <td colSpan="4">Arama kriterlerinize uygun uçuş bulunamamıştır.</td>
      </tr>
    </tbody>
  );
}
