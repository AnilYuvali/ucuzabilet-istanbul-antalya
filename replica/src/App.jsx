import { Currency } from "./Money";
import { useState, useEffect } from "react";
import { Header, Body, Footer, Locale, Signin, Loading } from "./Views";
import { AirlineFlights, selectedCarrier } from "./ActiveAirlines";
import Search from "./Search";
import { Fares, Promotions } from "./Offers";

const live = "https://www.ucuzabilet.com/istanbul-antalya-ucak-bileti";
const isPhone = () => matchMedia("(max-width: 735px)").matches;
export default function App() {
  const [region, setRegion] = useState({ country: "TR", language: "tr" });
  const [mobile, setMobile] = useState(isPhone),
    [menu, showMenu] = useState(false),
    [modal, show] = useState(null),
    [expanded, toggle] = useState({}),
    [currency, setCurrency] = useState("TL"),
    [top, back] = useState(false);
  useEffect(() => {
    const resize = () => {
      setMobile(isPhone());
      document.documentElement.dataset.isMobile = String(isPhone());
      document.documentElement.className =
        "language-tr " +
        (isPhone()
          ? "screen-xs"
          : innerWidth < 992
            ? "screen-sm"
            : "screen-md");
    };
    const scroll = () => back(scrollY > 170);
    const keyboard = (e) => {
      if (e.key === "Escape") {
        show(null);
        showMenu(false);
      } else if (
        ["Enter", " "].includes(e.key) &&
        e.target.matches('[role="button"]:not(button)')
      ) {
        e.preventDefault();
        e.target.click();
      }
    };
    resize();
    scroll();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", scroll);
    window.addEventListener("keydown", keyboard);
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("keydown", keyboard);
    };
  }, []);
  useEffect(() => {
    document.body.classList.toggle("modal-open", !!modal);
    if (modal) {
      const el = document.querySelector(".live-dialog .modal");
      el?.removeAttribute("aria-hidden");
      el?.focus({ preventScroll: true });
    }
  }, [modal]);
  function visit(url, loading = true) {
    if (!loading) {
      window.location.assign(url);
      return;
    }
    show("loading");
    setTimeout(() => {
      show(null);
      window.location.assign(url);
    }, 650);
  }
  function handle(e) {
    const el = e.target;
    if (el.closest('a[href="#"]')) e.preventDefault();
    if (
      el.closest('[data-dismiss="modal"],.modal-backdrop') ||
      el.classList.contains("modal")
    ) {
      show(null);
      return;
    }
    if (el.closest('[data-target="#modalLanguageCurrency"]')) show("locale");
    else if (el.closest('[data-target="#modalSignin"]')) show("signin");
    else if (el.closest("#btnLanguageCurrencyConfirm")) {
      let sel = document.getElementById("siteCurrencySelect");
      setRegion({
        country: document.getElementById("siteCountrySelect").value,
        language: document.getElementById("siteLanguageSelect").value,
      });
      setCurrency(sel.options[sel.selectedIndex].text);
      show(null);
    } else if (
      el.closest(
        '.btn-modal-remindPassword,#modalSignin button,#modalSignin a,#modalSignin input[readonly],#googleSignInButton,[data-target="#modalSignup"]',
      )
    )
      visit(live, false);
  }
  function faq(i) {
    return {
      role: "button",
      tabIndex: 0,
      "aria-expanded": !!expanded[i],
      onClick: () => toggle({ ...expanded, [i]: !expanded[i] }),
    };
  }
  function send(e) {
    e.preventDefault();
    let input = e.currentTarget.querySelector("input");
    input.setCustomValidity(
      /^[^@\s]+@[^@\s]+\.[^@\s]+$|^0?5\d{9}$/.test(
        input.value.replace(/\s/g, ""),
      )
        ? ""
        : "Lütfen geçerli bir e-posta adresi veya cep numarası giriniz.",
    );
    input.oninput = () => input.setCustomValidity("");
    if (input.reportValidity())
      visit("https://www.ucuzabilet.com/ucak-bileti-mobil-uygulama", false);
  }
  return (
    <div
      className="tw-contents"
      onClick={handle}
      onSubmit={(e) => e.preventDefault()}
    >
      <Header open={menu} toggle={() => showMenu(!menu)} currency={currency} />
      <Currency.Provider value={currency}>
        <main>
          {selectedCarrier ? (
            <AirlineFlights carrier={selectedCarrier} />
          ) : (
            <>
              <Search mobile={mobile} visit={visit} />
              <Body
                mobile={mobile}
                graph={<Fares visit={visit} />}
                promotions={<Promotions mobile={mobile} />}
                faq={faq}
                visit={visit}
                send={send}
                reset={() => {}}
              />
            </>
          )}
        </main>
      </Currency.Provider>
      <Footer />
      <div
        id="back-to-top"
        className="btn btn-primary btn-lg"
        aria-label="back to top"
        role="button"
        tabIndex={top ? 0 : -1}
        style={{ opacity: top ? 1 : 0, pointerEvents: top ? "auto" : "none" }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <div className="csprite bg-arrow_up" />
      </div>
      {modal && (
        <div className="live-dialog">
          <div className="modal-backdrop fade show" />
          {modal === "locale" ? (
            <Locale currency={currency} {...region} />
          ) : modal === "signin" ? (
            <Signin />
          ) : (
            <Loading />
          )}
        </div>
      )}
    </div>
  );
}
