import { Money } from "./Money";
import FareComparison from "./FareComparison";
import DirectFlights from "./DirectFlights";
import ActiveAirlines from "./ActiveAirlines";
import FlightServices from "./FlightServices";
import CheapestFlights from "./CheapestFlights";
import FastestFlights from "./FastestFlights";
import AirportComparison from "./AirportComparison";
import Tickets from "./Tickets";
export function Header({ open, toggle, currency }) {
  return (
    <header className={"header"} id={"header-navigation"}>
      {" "}
      <nav
        className={
          "navbar navbar-expand-lg navbar-dark bg-gray bg-blue navbar-new"
        }
      >
        {" "}
        <div className={"container navbar-container navbar-container-size"}>
          {" "}
          <button
            className={
              "navbar-toggler hamburger-toggler" + (open ? " is-active" : "")
            }
            onClick={toggle}
            aria-expanded={open}
            id={"navbarMenuToggleBtn"}
            type={"button"}
            aria-label={"Toggle navigation"}
          >
            {" "}
            <span className={"hamburger-icon"}>
              {" "}
              <span className={"bar"}></span> <span className={"bar"}></span>{" "}
              <span className={"bar"}></span>{" "}
            </span>{" "}
          </button>{" "}
          <a
            className={"navbar-brand d-lg-none"}
            href={"https://www.ucuzabilet.com/"}
          >
            {" "}
            <img
              className={"ub-ets-logo"}
              src={"./media/19-ub-ets-logo-new.svg"}
              width={"121"}
              height={"40"}
              alt={"Ucuz Uçak Bileti Al & En Uygun Uçak Bileti Fiyatları"}
            />{" "}
          </a>{" "}
          <a
            id={"navbarToggleBtn"}
            className={"nav-sign nav-sign-width d-lg-none"}
            href={"#"}
            data-toggle={"modal"}
            data-target={"#modalSignin"}
            aria-label={"Giriş"}
          >
            <img
              alt={"login-icon"}
              width={"32"}
              height={'32"'}
              src={"./media/72-login-icon.svg"}
              loading={"lazy"}
              className={"nav-icon"}
            />
          </a>{" "}
          <div
            className={"navbar-collapse" + (open ? " open" : "")}
            id={"navbar"}
          >
            {" "}
            <a
              className={"navbar-brand navbar-brand-web d-none d-lg-flex"}
              href={"https://www.ucuzabilet.com/"}
            >
              {" "}
              <img
                className={"ub-ets-logo"}
                src={"./media/19-ub-ets-logo-new.svg"}
                width={"154"}
                height={"56"}
                alt={"Ucuz Uçak Bileti Al & En Uygun Uçak Bileti Fiyatları"}
              />{" "}
              <div className={"brand-web"}>
                {" "}
                <img
                  width={"134"}
                  height={"10"}
                  alt={"brand ets"}
                  loading={"lazy"}
                  src={"./media/26-brand-ets.svg"}
                />{" "}
              </div>{" "}
            </a>{" "}
            <ul className={"navbar-nav navbar-nav-left"}>
              <li className={"nav-item"}>
                {" "}
                <a
                  className={"nav-link"}
                  id={"header-flight"}
                  href={"https://www.ucuzabilet.com/"}
                  title={"Uçak Bileti"}
                >
                  {"Uçak"}
                </a>{" "}
              </li>
              <li className={"nav-item"}>
                {" "}
                <a
                  className={"nav-link"}
                  href={"https://www.ucuzabilet.com/otel"}
                  id={"header-hotel"}
                  title={"Otel"}
                >
                  {"Otel"}
                </a>{" "}
              </li>
              <li className={"nav-item"}>
                {" "}
                <a
                  className={"nav-link"}
                  href={"https://www.ucuzabilet.com/otobus-bileti"}
                  id={"header-bus"}
                  title={"Otobüs Bileti"}
                >
                  {"Otobüs"}
                </a>{" "}
              </li>
              <li className={"nav-item"}>
                {" "}
                <a
                  className={"nav-link"}
                  href={"https://www.ucuzabilet.com/arac-kiralama"}
                  id={"header-car"}
                  title={"Araç Kiralama"}
                >
                  {"Araç"}
                </a>{" "}
              </li>
              <li className={"nav-item"}>
                {" "}
                <a
                  className={"nav-link"}
                  href={"https://www.ucuzabilet.com/transfer"}
                  id={"header-transfer"}
                  title={"Transfer"}
                >
                  {"Transfer"}
                </a>{" "}
              </li>
              <li className={"nav-item"}>
                {" "}
                <a
                  className={"nav-link"}
                  href={"https://www.ucuzabilet.com/seyahat-saglik-sigortasi"}
                  id={"header-seyahat-saglik-sigortasi"}
                  title={"Seyahat Sigortası"}
                >
                  {"Sigorta"}
                </a>{" "}
              </li>
              <li className={"nav-item"}>
                {" "}
                <a
                  className={"nav-link"}
                  href={"https://www.ucuzabilet.com/kampanyalar"}
                  id={"header-campaigns"}
                  title={"Kampanyalar"}
                >
                  {"Kampanyalar"}
                </a>{" "}
              </li>
            </ul>{" "}
            <ul className={"navbar-nav ml-auto navbar-nav-right"}>
              <li className={"nav-item transaction-menu"}>
                {" "}
                <a
                  className={"nav-link "}
                  href={"https://www.ucuzabilet.com/rezervasyonlarim"}
                >
                  {" "}
                  <img
                    style={{ marginBottom: "3px" }}
                    width={"14"}
                    height={"14"}
                    alt={"Rezervasyon İşlemleri"}
                    loading={"lazy"}
                    src={"./media/33-scribble.svg"}
                  />
                  {" Rezervasyon İşlemleri"}
                </a>{" "}
              </li>
              <li className={"nav-item"}>
                {" "}
                <a
                  className={"nav-link "}
                  href={"https://www.ucuzabilet.com/yardim"}
                >
                  <img
                    style={{ marginBottom: "3px", marginRight: "4px" }}
                    width={"14"}
                    height={"14"}
                    alt={"Yardım"}
                    loading={"lazy"}
                    className={"arabic-icons-margin"}
                    src={"./media/29-help.svg"}
                  />
                  {"Yardım"}
                </a>{" "}
              </li>
              <li className={"nav-item nav-item-signup"}>
                {" "}
                <a
                  className={"nav-link"}
                  href={"#"}
                  data-toggle={"modal"}
                  id={"show-register-popup"}
                  data-target={"#modalSignup"}
                >
                  <img
                    alt={"signup"}
                    width={"19"}
                    height={"19"}
                    loading={"lazy"}
                    className={"signClass arabic-icons-margin"}
                    src={"./media/more-signup.svg"}
                  />
                  {"Üye ol"}
                </a>{" "}
              </li>
              <li className={"nav-item nav-item-modal-signin"}>
                {" "}
                <a
                  className={"nav-link"}
                  href={"#"}
                  data-toggle={"modal"}
                  data-target={"#modalSignin"}
                >
                  <img
                    alt={"signin"}
                    width={"18"}
                    height={"18"}
                    loading={"lazy"}
                    className={"signClass arabic-icons-margin"}
                    src={"./media/28-signin.svg"}
                  />
                  {"Giriş"}
                </a>{" "}
              </li>
              <li className={"nav-item site-customizer dropdown"}>
                {" "}
                <div
                  id={"languageCurrencyMenu"}
                  role={"button"}
                  className={"nav-link"}
                  aria-haspopup={"true"}
                  aria-expanded={"false"}
                  data-toggle={"modal"}
                  data-target={"#modalLanguageCurrency"}
                >
                  {" "}
                  <img
                    className={"mr-1 mb-1"}
                    width={"14"}
                    height={"14"}
                    alt={"Türkçe"}
                    loading={"lazy"}
                    src={"./media/40-lang-icon.svg"}
                  />{" "}
                  <span id={"siteLanguageArea"}>{"Türkçe"}</span>{" "}
                  <span id={"languageCurrencyDivider"}>{"|"}</span>{" "}
                  <span id={"siteCurrencyArea"}>{currency}</span>{" "}
                </div>{" "}
              </li>
              <li className={"nav-item d-sm-none"}>
                {" "}
                <a
                  className={"nav-link"}
                  href={"https://www.ucuzabilet.com/hakkimizda"}
                >
                  {"İletişim / Hakkımızda"}
                </a>{" "}
              </li>
            </ul>{" "}
          </div>{" "}
        </div>{" "}
      </nav>{" "}
      <div className={"brand-mobile d-lg-none"}>
        {" "}
        <img
          width={"134"}
          height={"10"}
          alt={"brand ets"}
          loading={"lazy"}
          src={"./media/26-brand-ets.svg"}
        />{" "}
      </div>{" "}
    </header>
  );
}
export function Hero({ children }) {
  return (
    <aside>
      {" "}
      <div id={"cover-img"} className={"parallax-cover-image cover-img-new"}>
        {" "}
        <img
          src={"./media/18-AYT-city.jpg"}
          alt={"index"}
          fetchPriority={"high"}
          className={"banner-background-image"}
          loading={"eager"}
        />{" "}
        <br />{" "}
        <div className={"regulation-wrapper"}>
          {" "}
          <span style={{ color: "white" }} className={"mr-2"}>
            {"Ets Ersoy Turizm Seyahat Acentesi Belge No: 2242"}
          </span>{" "}
        </div>{" "}
        {children}{" "}
      </div>{" "}
    </aside>
  );
}
export function Tabs({ children, tabProps }) {
  return (
    <div id={"searchForm"} className={"searchFormPosition "}>
      {" "}
      <div className={"container"}>
        {" "}
        <div className={"searchCategoryTabs"}>
          {" "}
          <ul className={"searchCategoryTab"}>
            <li {...tabProps("flight")} data-tab={"flight"}>
              {" "}
              <img
                src={"./media/42-searchflight.svg"}
                loading={"lazy"}
                width={"16"}
                height={"16"}
                alt={"Uçak Bileti"}
                className={"search-flight-icon"}
              />{" "}
              <span className={" "}>{" Uçak Bileti"}</span>{" "}
            </li>{" "}
            <li {...tabProps("hotel")} data-tab={"hotel"}>
              {" "}
              <img
                src={"./media/31-searchhotel.svg"}
                loading={"lazy"}
                width={"16"}
                height={"16"}
                alt={"Otel"}
                className={"search-flight-icon"}
              />
              <span className={" "}>{"Otel"}</span>{" "}
            </li>{" "}
            <li {...tabProps("bus")} data-tab={"bus"}>
              {" "}
              <img
                src={"./media/37-buss.svg"}
                loading={"lazy"}
                width={"16"}
                height={"16"}
                alt={"Otobüs"}
                className={"search-flight-icon"}
              />
              {" Otobüs Bileti"}
            </li>{" "}
            <li {...tabProps("car")} data-tab={"car"}>
              {" "}
              <img
                src={"./media/30-searchcar.svg"}
                loading={"lazy"}
                width={"16"}
                height={"12"}
                alt={"Araç Kiralama"}
                className={"search-flight-icon search-car-icon"}
              />{" "}
              <span className={" "}>{"Araç Kiralama"}</span>{" "}
            </li>{" "}
            <li {...tabProps("transfer")} data-tab={"transfer"}>
              {" "}
              <img
                src={"./media/34-searchtransfer.svg"}
                loading={"lazy"}
                width={"16"}
                height={"16"}
                alt={"Transfer"}
                className={"search-flight-icon"}
              />
              {"Transfer"}
            </li>
          </ul>{" "}
        </div>{" "}
        {children}
        <a
          className="alternativeFlight"
          href="https://www.ucuzabilet.com/antalya-istanbul-ucak-bileti"
        >
          Antalya - İstanbul Uçak Bileti için tıklayın!
        </a>{" "}
      </div>{" "}
    </div>
  );
}
export function HeroMobile({ children }) {
  return (
    <aside>
      {" "}
      <div
        style={{ backgroundImage: "none", backgroundPosition: "0" }}
        id={"cover-img"}
        className={"parallax-cover-image cover-img-new"}
      >
        {" "}
        {children}{" "}
      </div>{" "}
      <div className={"regulation-wrapper"}>
        {" "}
        <span>{"Ets Ersoy Turizm Seyahat Acentesi Belge No: 2242"}</span>{" "}
      </div>{" "}
    </aside>
  );
}
export function TabsMobile({ children, tabProps }) {
  return (
    <div id={"searchForm"} className={"searchFormPosition "}>
      {" "}
      <div className={"container"}>
        {" "}
        <div className={"searchCategoryTabs"}>
          {" "}
          <ul className={"searchCategoryTab"}>
            <li {...tabProps("flight")} data-tab={"flight"}>
              {" "}
              <img
                src={"./media/42-searchflight.svg"}
                loading={"lazy"}
                width={"16"}
                height={"16"}
                alt={"Uçak Bileti"}
                className={"search-flight-icon"}
              />{" "}
              <span className={" "}>{" Uçak"}</span>{" "}
            </li>{" "}
            <li {...tabProps("hotel")} data-tab={"hotel"}>
              {" "}
              <img
                src={"./media/31-searchhotel.svg"}
                loading={"lazy"}
                width={"16"}
                height={"16"}
                alt={"Otel"}
                className={"search-flight-icon"}
              />
              <span className={" "}>{"Otel"}</span>{" "}
            </li>{" "}
            <li {...tabProps("bus")} data-tab={"bus"}>
              {" "}
              <img
                src={"./media/37-buss.svg"}
                loading={"lazy"}
                width={"16"}
                height={"16"}
                alt={"Otobüs"}
                className={"search-flight-icon"}
              />
              {" Otobüs"}
            </li>{" "}
            <li {...tabProps("car")} data-tab={"car"}>
              {" "}
              <img
                src={"./media/30-searchcar.svg"}
                loading={"lazy"}
                width={"16"}
                height={"12"}
                alt={"Araç Kiralama"}
                className={"search-flight-icon search-car-icon"}
              />{" "}
              <span className={" "}>{"Araç"}</span>{" "}
            </li>{" "}
            <li {...tabProps("transfer")} data-tab={"transfer"}>
              {" "}
              <img
                src={"./media/34-searchtransfer.svg"}
                loading={"lazy"}
                width={"16"}
                height={"16"}
                alt={"Transfer"}
                className={"search-flight-icon"}
              />
              {"Transfer"}
            </li>
          </ul>{" "}
        </div>{" "}
        {children}
        <a
          className="alternativeFlight"
          href="https://www.ucuzabilet.com/antalya-istanbul-ucak-bileti"
        >
          Antalya - İstanbul Uçak Bileti için tıklayın!
        </a>{" "}
      </div>{" "}
    </div>
  );
}
export function Flight({ s, DateButton }) {
  return (
    <div className={"search-area flight-search-area"}>
      {" "}
      <div className={"row mx-0 search-direction-wrapper"}>
        {" "}
        <div className={"col-lg-12 mt-3 ml-1 searchRadios"}>
          {" "}
          <div className={"custom-control custom-radio custom-control-inline"}>
            {" "}
            <input
              {...s.field("rbOneway")}
              type={"radio"}
              id={"rbOneway"}
              name={"rbFlightSearchType"}
              className={"custom-control-input"}
              data-tab={"oneway"}
            />{" "}
            <label className={"custom-control-label"} htmlFor={"rbOneway"}>
              {"Tek Yön"}
            </label>{" "}
          </div>{" "}
          <div className={"custom-control custom-radio custom-control-inline"}>
            {" "}
            <input
              {...s.field("rbRoundtrip")}
              type={"radio"}
              id={"rbRoundtrip"}
              name={"rbFlightSearchType"}
              className={"custom-control-input"}
              data-tab={"roundtrip"}
            />{" "}
            <label className={"custom-control-label"} htmlFor={"rbRoundtrip"}>
              {"Gidiş-Dönüş"}
            </label>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <div id={"traditionalSearch"} className={"row"}>
        {" "}
        <div className={"col-lg-11 col-md-12 search-banner-wrapper"}>
          {" "}
          <div className={"col-lg-12"}>
            {" "}
            <div className={"row"}>
              {" "}
              <div className={"col-lg-4 col-md-6 col-12 search-col"}>
                {" "}
                <label>
                  <img
                    width={"13"}
                    height={"10"}
                    src={"./media/36-plane-departure.svg"}
                    loading={"lazy"}
                    alt={"Plane Departure"}
                  />
                  {"Nereden"}
                </label>{" "}
                <input
                  {...s.field("from_text")}
                  id={"from_text"}
                  type={"text"}
                  className={"form-control searchBarInput autocomplete-flight"}
                  placeholder={"Havalimanı Adı/Kodu, Şehir"}
                  name={"from"}
                  data-search-parameter={"true"}
                  autoComplete={"off"}
                />{" "}
                <div
                  {...s.swapButton}
                  id={"exchangeFlightIcon"}
                  className={"exchangeIcon"}
                  data-cursor={"on"}
                >
                  <img
                    loading={"lazy"}
                    className={"exchange"}
                    alt={"exchange"}
                    width={"24"}
                    height={"24"}
                    src={
                      s.mobile
                        ? "./media/78-exchange-responsive.svg"
                        : "./media/41-exchange.svg"
                    }
                  />
                </div>{" "}
                <span className={"input-error d-none"}></span>{" "}
              </div>{" "}
              <div className={"col-lg-4 col-md-6 col-12 search-col"}>
                {" "}
                <label>
                  <img
                    height={"14"}
                    width={"16"}
                    src={"./media/38-plane-arrival.svg"}
                    loading={"lazy"}
                    alt={"Plane Arrival"}
                  />
                  {"Nereye"}
                </label>{" "}
                <input
                  {...s.field("to_text")}
                  id={"to_text"}
                  type={"text"}
                  className={"form-control searchBarInput autocomplete-flight"}
                  placeholder={"Havalimanı adı/kodu, Şehir"}
                  name={"to"}
                  data-search-parameter={"true"}
                  autoComplete={"off"}
                />{" "}
                <span className={"input-error d-none"}></span>{" "}
              </div>{" "}
              <div className={"col-lg-4 col-sm-12 col-12 pl-3 pl-md-0 pl-md-0"}>
                {" "}
                <div className={"row"}>
                  {" "}
                  <div
                    className={
                      "col-md-4 col-6 datepicker-box where-date-go search-col"
                    }
                  >
                    {" "}
                    <div className={"form-group"}>
                      {" "}
                      <label>
                        <img
                          className={"calendar-icon"}
                          loading={"lazy"}
                          src={"./media/22-calendar.svg"}
                          alt={"calendar"}
                          height={"11"}
                          width={"10"}
                        />
                        {"Gidiş"}
                      </label>{" "}
                      <div className={"datepicker-box-blank"}>
                        {" "}
                        <input type="hidden" id="whereDepartDate" readOnly />
                        <DateButton id="whereDepartDate" />{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                  <div
                    className={
                      "col-md-4 col-6 datepicker-box where-date-turn search-col"
                    }
                  >
                    {" "}
                    <div className={"form-group"}>
                      {" "}
                      <label>
                        <img
                          className={"calendar-icon"}
                          loading={"lazy"}
                          src={"./media/22-calendar.svg"}
                          alt={"calendar"}
                          width={"10"}
                          height={"11"}
                        />
                        {"Dönüş"}
                      </label>{" "}
                      <div className={"datepicker-box-blank"}>
                        {" "}
                        <input type="hidden" id="whereBackDate" readOnly />
                        <DateButton id="whereBackDate" />{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                  <div
                    className={
                      "col-md-4 col-12 passenger-select search-col px-1"
                    }
                  >
                    <label>
                      <img
                        width={"10"}
                        height={"8"}
                        src={"./media/35-passengers.svg"}
                        loading={"lazy"}
                        alt={"Passengers"}
                      />
                      {"Yolcular"}
                    </label>{" "}
                    <div className={"passenger-search-list"}>
                      <a onClick={s.passengers} href={"#"}>
                        <span className={"totalPassengerCount"}>{s.total}</span>{" "}
                        <span className={"totalPassengerLabel"}>{"Yolcu"}</span>{" "}
                        <span className={"cabinTypeShortLabel"}>
                          {s.cabin === 2 ? "/Ekonomi" : "/Business"}
                        </span>
                      </a>{" "}
                      <img
                        width={"13"}
                        height={"13"}
                        loading={"lazy"}
                        alt={"angle-down"}
                        src={"./media/39-angle-down.png"}
                        className={"down-icon"}
                      />{" "}
                      <input type="hidden" id="cabinType" readOnly />{" "}
                      <div
                        className={
                          s.popup === "passengers"
                            ? "passenger-list"
                            : "passenger-list d-none"
                        }
                        data-opened={"0"}
                      >
                        <span className={"passenger-list-title"}>
                          <label>{"Yolcu"}</label>{" "}
                          <button
                            onClick={s.close}
                            type={"button"}
                            aria-label={"Close"}
                            className={
                              "close passenger-list-close btn-close-mobile"
                            }
                          >
                            {"×"}
                          </button>
                        </span>{" "}
                        <div className={"passenger-list-inner"}>
                          <div className={"passenger-row"}>
                            <div className={"passenger-row-grid"}>
                              <label
                                className={"text-left passenger-type-text"}
                              >
                                {"Yetişkin (12+)"}
                              </label>{" "}
                              <div className={"passenger-count-buttons"}>
                                <div {...s.counter("ADULT", -1)}>
                                  <span className={"input-group-text"}>
                                    <i
                                      aria-hidden={"true"}
                                      className={"csprite bg-bg_minus m-auto"}
                                    ></i>
                                  </span>
                                </div>{" "}
                                <input
                                  {...s.field("ADULT")}
                                  type={"text"}
                                  name={"ADULT"}
                                  readOnly={true}
                                  autoComplete={"off"}
                                  data-search-parameter={"true"}
                                  className={
                                    "form-control passengerCountInput text-center"
                                  }
                                />{" "}
                                <div {...s.counter("ADULT", 1)}>
                                  <span className={"input-group-text"}>
                                    <i
                                      aria-hidden={"true"}
                                      className={"csprite bg-bg_plus m-auto"}
                                    ></i>
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>{" "}
                          <div className={"passenger-row"}>
                            <div className={"passenger-row-grid"}>
                              <label
                                className={"text-left passenger-type-text"}
                              >
                                {"Çocuk (2 - 11)"}
                              </label>{" "}
                              <div className={"passenger-count-buttons"}>
                                <div {...s.counter("CHILD", -1)}>
                                  <span className={"input-group-text"}>
                                    <i
                                      aria-hidden={"true"}
                                      className={"csprite bg-bg_minus m-auto"}
                                    ></i>
                                  </span>
                                </div>{" "}
                                <input
                                  {...s.field("CHILD")}
                                  type={"text"}
                                  name={"CHILD"}
                                  readOnly={true}
                                  autoComplete={"off"}
                                  data-search-parameter={"true"}
                                  className={
                                    "form-control passengerCountInput text-center"
                                  }
                                />{" "}
                                <div {...s.counter("CHILD", 1)}>
                                  <span className={"input-group-text"}>
                                    <i
                                      aria-hidden={"true"}
                                      className={"csprite bg-bg_plus m-auto"}
                                    ></i>
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>{" "}
                          <div className={"passenger-row"}>
                            <div className={"passenger-row-grid"}>
                              <label
                                className={"text-left passenger-type-text"}
                              >
                                {"Bebek (0 - 2)"}
                              </label>{" "}
                              <div className={"passenger-count-buttons"}>
                                <div {...s.counter("INFANT", -1)}>
                                  <span className={"input-group-text"}>
                                    <i
                                      aria-hidden={"true"}
                                      className={"csprite bg-bg_minus m-auto"}
                                    ></i>
                                  </span>
                                </div>{" "}
                                <input
                                  {...s.field("INFANT")}
                                  type={"text"}
                                  name={"INFANT"}
                                  readOnly={true}
                                  autoComplete={"off"}
                                  data-search-parameter={"true"}
                                  className={
                                    "form-control passengerCountInput text-center"
                                  }
                                />{" "}
                                <div {...s.counter("INFANT", 1)}>
                                  <span className={"input-group-text"}>
                                    <i
                                      aria-hidden={"true"}
                                      className={"csprite bg-bg_plus m-auto"}
                                    ></i>
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>{" "}
                          <div className={"passenger-error d-none"}></div>
                        </div>{" "}
                        <div className={"cabin-type-selector"}>
                          <div className={"cabin-type-selector-border"}>
                            <label className={"cabin-type-label"}>
                              {"Sınıf"}
                            </label>{" "}
                            <div className={"cabin-type-buttons"}>
                              <button
                                {...s.cabinProps(2)}
                                type={"button"}
                                data-cabin-value={"2"}
                              >
                                {"Ekonomi"}
                              </button>{" "}
                              <button
                                {...s.cabinProps(3)}
                                type={"button"}
                                data-cabin-value={"3"}
                              >
                                {"Business"}
                              </button>
                            </div>
                          </div>
                        </div>{" "}
                        <div className={"passenger-close-row"}>
                          <button
                            onClick={s.close}
                            className={
                              "btn btn-primary btn-close-mobile close-passenger-btn "
                            }
                          >
                            {" Uygula"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <div className={"col-lg-12 col-md-12 searchBar-additional"}>
            {" "}
            <div className={"row"}>
              {" "}
              <div
                className={
                  "form-group col-md-3 col-sm-6 col-7 additionalContent-Direct"
                }
              >
                {" "}
                <div className={"custom-control custom-checkbox"}>
                  {" "}
                  <input
                    {...s.field("directFlightsOnly")}
                    type={"checkbox"}
                    className={"custom-control-input"}
                    name={"directFlightsOnly"}
                    id={"directFlightsOnly"}
                    data-search-parameter={"true"}
                  />{" "}
                  <label
                    className={"custom-control-label"}
                    htmlFor={"directFlightsOnly"}
                  >
                    {" Sadece aktarmasız uçuşlar"}
                  </label>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div
          className={"col-lg-1 col-md-12 col-12  pl-0 searchForm-btn-balancer"}
        >
          {" "}
          <button
            onClick={s.submit}
            type={"button"}
            id={"searchFormSubmit"}
            className={"btn btn-primary btn-block search-button"}
          >
            {" "}
            <span className={"searchForm-btn-mobile"}>
              {"UCUZ BİLET ARA"}
            </span>{" "}
            <span className={"searchForm-btn-web"}>{"ARA"}</span>{" "}
          </button>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
}
export function Hotel({ s, DateButton }) {
  return (
    <div
      id={"hotelSearch"}
      className={"search-area hotel-search-area hotel-search-form"}
    >
      {" "}
      <div className={"row m-0"}>
        {" "}
        <div className={"col-lg-12 col-md-12 search-columns-area"}>
          {" "}
          <div className={"row m-0"}>
            {" "}
            <div className={"col-lg-6 col-md-12 col-12 search-col search-row"}>
              {" "}
              <label>
                <img
                  width={"9"}
                  height={"11"}
                  loading={"lazy"}
                  alt={"map-marker"}
                  src={"./media/83-map-marker.svg"}
                />
                {"Nereye Gitmek İstiyorsunuz?"}
              </label>{" "}
              <input
                {...s.field("hotel_text")}
                id={"hotel_text"}
                type={"text"}
                className={
                  "form-control searchBarInput autocomplete-hotel ets-MUST"
                }
                placeholder={"Otel, Şehir, Bölge"}
                name={"hotel"}
                data-search-parameter={"true"}
                autoComplete={"off"}
              />{" "}
              <span className={"input-error hotel-text d-none"}>
                {"* Lütfen otel, şehir, bölge seçiniz."}
              </span>{" "}
            </div>{" "}
            <div className={"col-lg-6 col-md-6 col-12 searchFormPickerArea"}>
              {" "}
              <div className={"row"}>
                {" "}
                <div
                  className={
                    "col-md-3 col-6 datepicker-box checkIn-datepicker search-col"
                  }
                >
                  {" "}
                  <div className={"form-group"}>
                    {" "}
                    <label>
                      <img
                        loading={"lazy"}
                        className={"calendar-icon"}
                        src={"./media/22-calendar.svg"}
                        alt={"calendar"}
                        height={"11"}
                        width={"10"}
                      />
                      {"Giriş"}
                    </label>{" "}
                    <div className={"datepicker-box-blank"}>
                      {" "}
                      <input type="hidden" id="searchCheckInDate" readOnly />
                      <DateButton id="searchCheckInDate" />{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
                <div
                  className={
                    "col-md-3 col-6 datepicker-box checkOut-datepicker search-col"
                  }
                >
                  {" "}
                  <div className={"form-group"}>
                    {" "}
                    <label>
                      <img
                        loading={"lazy"}
                        className={"calendar-icon mr-1"}
                        src={"./media/22-calendar.svg"}
                        alt={"calendar"}
                        width={"10"}
                        height={"11"}
                      />
                      {"Çıkış"}
                    </label>{" "}
                    <div className={"datepicker-box-blank"}>
                      {" "}
                      <input type="hidden" id="searchCheckOutDate" readOnly />
                      <DateButton id="searchCheckOutDate" />{" "}
                    </div>{" "}
                  </div>{" "}
                  <div className={"hotel-search-stay-day invisible"}>
                    {" "}
                    <img
                      className={"stay-night"}
                      loading={"lazy"}
                      alt={"stay-night"}
                      src={"./media/82-stay-night.png"}
                    />{" "}
                    <span
                      id={"hotelTotalNights"}
                      className={"d-inline hotelTotalNights"}
                    ></span>{" "}
                    <span className={"d-inline"}>{"Gece"}</span>{" "}
                  </div>{" "}
                </div>{" "}
                <div
                  id={"guest-form"}
                  className={"col-md-6 col-12 passenger-select search-col"}
                >
                  <div id={"hotelSearchGuestsForm"}>
                    <div className={"row no-gutters pt-0"}>
                      <label
                        id={"passenger-list-area-label"}
                        className={"col-12"}
                      >
                        <img
                          loading={"lazy"}
                          width={"10"}
                          height={"8"}
                          alt={"passenger"}
                          src={"./media/35-passengers.svg"}
                          className={"d-inline-block mr-1"}
                        />
                        {"Misafir"}
                      </label>{" "}
                      <div
                        id={"passenger-list-area"}
                        className={
                          "col-12 col-md-7 passenger-search-list font-size-13 "
                        }
                      >
                        <a onClick={s.passengers} href={"#"}>
                          <span className={"totalGuestCount"}>{s.total}</span>{" "}
                          <span className={"totalGuestLabel"}>{"Kişi"}</span>
                        </a>{" "}
                        <img
                          width={"13"}
                          height={"13"}
                          loading={"lazy"}
                          alt={"angle-down"}
                          src={"./media/39-angle-down.png"}
                          className={"down-icon"}
                        />{" "}
                        <div
                          className={
                            s.popup === "passengers"
                              ? "passenger-list"
                              : "passenger-list d-none"
                          }
                          data-opened={"0"}
                        >
                          <span className={"passenger-list-title"}>
                            <label>{"Kişi"}</label>{" "}
                            <button
                              onClick={s.close}
                              type={"button"}
                              aria-label={"Close"}
                              className={
                                "close passenger-list-close close-passengers-list btn-close-mobile"
                              }
                            >
                              {"×"}
                            </button>
                          </span>{" "}
                          <div className={"row m-0"}>
                            <div className={"passenger-list-inner col-12"}>
                              <div className={"row"}>
                                <label
                                  className={
                                    "col-6 text-left pt-2 pl-1 passanger-info-label"
                                  }
                                >
                                  {"Yetişkin"}
                                </label>{" "}
                                <div
                                  className={
                                    "input-group col-6 px-0 counter-wrapper"
                                  }
                                >
                                  <div {...s.counter("adult_1", -1)}>
                                    <span className={"input-group-text"}>
                                      <i
                                        aria-hidden={"true"}
                                        className={"csprite bg-bg_minus m-auto"}
                                      ></i>
                                    </span>
                                  </div>{" "}
                                  <input
                                    {...s.field("adult_1")}
                                    type={"text"}
                                    name={"adult_1"}
                                    readOnly={true}
                                    autoComplete={"off"}
                                    data-search-parameter={"true"}
                                    className={"form-control text-center"}
                                  />{" "}
                                  <div {...s.counter("adult_1", 1)}>
                                    <span className={"input-group-text"}>
                                      <i
                                        aria-hidden={"true"}
                                        className={"csprite bg-bg_plus m-auto"}
                                      ></i>
                                    </span>
                                  </div>
                                </div>
                              </div>{" "}
                              <div className={"row"}></div>{" "}
                              <div className={"row mt-3"}>
                                <label
                                  className={
                                    "col-6  text-left pt-2 pl-1 passanger-info-label"
                                  }
                                >
                                  {"Çocuk"}
                                </label>{" "}
                                <div
                                  className={
                                    "input-group col-6 px-0 counter-wrapper"
                                  }
                                >
                                  <div {...s.counter("child_1", -1)}>
                                    <span className={"input-group-text"}>
                                      <i
                                        aria-hidden={"true"}
                                        className={"csprite bg-bg_minus m-auto"}
                                      ></i>
                                    </span>
                                  </div>{" "}
                                  <input
                                    {...s.field("child_1")}
                                    type={"text"}
                                    name={"child_1"}
                                    readOnly={true}
                                    autoComplete={"off"}
                                    data-search-parameter={"true"}
                                    className={"form-control text-center"}
                                  />{" "}
                                  <div {...s.counter("child_1", 1)}>
                                    <span className={"input-group-text"}>
                                      <i
                                        aria-hidden={"true"}
                                        className={"csprite bg-bg_plus m-auto"}
                                      ></i>
                                    </span>
                                  </div>
                                </div>
                              </div>{" "}
                              <div className={"row"}></div>
                            </div>
                          </div>{" "}
                          <div className={"row mt-4"}>
                            <div
                              className={
                                "col-12 text-right pb-2 room-area-search-btn"
                              }
                            >
                              <button
                                onClick={s.submit}
                                type={"button"}
                                className={
                                  "btn btn-primary searchHotel-inner-btn"
                                }
                              >
                                {"ARA"}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>{" "}
                      <div
                        className={
                          "col-12 col-md-5 pl-md-2 pt-md-0 hotelSearchFormButtonWrapper"
                        }
                      >
                        <button
                          onClick={s.submit}
                          type={"button"}
                          id={"searchFormHotelSubmit"}
                          className={
                            "btn btn-primary font-weight-bold btn-block search-button-hotel"
                          }
                        >
                          {"ARA"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
}
export function Bus({ s, DateButton }) {
  return (
    <div
      id={"traditionalBusSearch"}
      className={"search-area bus-search-area bus-search-form"}
    >
      {" "}
      <div className={"row mx-0"}>
        {" "}
        <div className={"col-lg-12 pr-md-0 searchRadios"}>
          {" "}
          <div className={"custom-control custom-radio custom-control-inline"}>
            {" "}
            <input
              {...s.field("busOneWay")}
              type={"radio"}
              id={"busOneWay"}
              name={"rbBusSearchType"}
              className={"custom-control-input"}
              data-tab={"oneway"}
            />{" "}
            <label className={"custom-control-label"} htmlFor={"busOneWay"}>
              {"Tek Yön"}
            </label>{" "}
          </div>{" "}
          <div className={"custom-control custom-radio custom-control-inline"}>
            {" "}
            <input
              {...s.field("busRoundTrip")}
              type={"radio"}
              id={"busRoundTrip"}
              name={"rbBusSearchType"}
              className={"custom-control-input"}
              data-tab={"roundtrip"}
            />{" "}
            <label className={"custom-control-label"} htmlFor={"busRoundTrip"}>
              {"Gidiş-Dönüş"}
            </label>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <div className={"row mx-0"}>
        {" "}
        <div className={"col-lg-11 col-md-12 pr-md-0 pl-0 search-columns-area"}>
          {" "}
          <div className={"col-lg-12"}>
            {" "}
            <div className={"row"}>
              {" "}
              <div
                className={
                  "col-lg-4 col-md-6 col-12 search-col bus-from-wrapper"
                }
              >
                {" "}
                <label>
                  <img
                    width={"9"}
                    height={"11"}
                    className={"mr-1"}
                    loading={"lazy"}
                    alt={"map-marker"}
                    src={"./media/83-map-marker.svg"}
                  />
                  {"Nereden"}
                </label>{" "}
                <div className={"position-relative"}>
                  {" "}
                  <input
                    {...s.field("bus_from_text")}
                    id={"bus_from_text"}
                    type={"text"}
                    className={"form-control searchBarInput autocomplete-bus"}
                    placeholder={"İl veya ilçe adı"}
                    name={"bus_from"}
                    data-search-parameter={"true"}
                    autoComplete={"off"}
                  />{" "}
                  <span className={"input-error d-none"}></span>{" "}
                  <span {...s.swapButton} className={"exchangeIcon"}>
                    {" "}
                    <img
                      loading={"lazy"}
                      className={"exchange"}
                      width={"14"}
                      height={"11"}
                      alt={"exchange"}
                      src={
                        s.mobile
                          ? "./media/78-exchange-responsive.svg"
                          : "./media/41-exchange.svg"
                      }
                    />{" "}
                  </span>{" "}
                </div>{" "}
              </div>{" "}
              <div
                className={"col-lg-4 col-md-6 col-12 search-col bus-to-wrapper"}
              >
                {" "}
                <label>
                  <img
                    width={"9"}
                    height={"11"}
                    className={"mr-1"}
                    loading={"lazy"}
                    alt={"map-marker"}
                    src={"./media/83-map-marker.svg"}
                  />
                  {"Nereye"}
                </label>{" "}
                <div>
                  {" "}
                  <input
                    {...s.field("bus_to_text")}
                    id={"bus_to_text"}
                    type={"text"}
                    className={"form-control searchBarInput autocomplete-bus"}
                    placeholder={"İl veya ilçe adı"}
                    name={"bus_to"}
                    data-search-parameter={"true"}
                    autoComplete={"off"}
                  />{" "}
                  <span className={"input-error d-none"}></span>{" "}
                </div>{" "}
              </div>{" "}
              <div className={"col-lg-4 col-md-6 col-12 search-col"}>
                {" "}
                <div className={"row"}>
                  {" "}
                  <div className={"col-6 bus-from-date-wrapper"}>
                    {" "}
                    <label>
                      <img
                        className={"d-inline-block mr-1"}
                        loading={"lazy"}
                        alt={"calendar"}
                        src={"./media/22-calendar.svg"}
                      />
                      {"Gidiş Tarihi"}
                    </label>{" "}
                    <div className={"date-wrapper"}>
                      {" "}
                      <div className={"datepicker-box checkIn-datepicker-bus"}>
                        {" "}
                        <div className={"datepicker-box-blank"}>
                          {" "}
                          <input type="hidden" id="busDate" readOnly />
                          <DateButton id="busDate" />{" "}
                        </div>{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                  <div className={"col-6 pl-0"}>
                    {" "}
                    <label>
                      <img
                        className={"d-inline-block mr-1"}
                        loading={"lazy"}
                        alt={"calendar"}
                        src={"./media/22-calendar.svg"}
                      />
                      {"Dönüş Tarihi"}
                    </label>{" "}
                    <div className={"date-wrapper"}>
                      {" "}
                      <div className={"datepicker-box checkOut-datepicker-bus"}>
                        {" "}
                        <div className={"datepicker-box-blank"}>
                          {" "}
                          <input type="hidden" id="busReturnDate" readOnly />
                          <DateButton id="busReturnDate" />{" "}
                        </div>{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div
          className={"col-lg-1 col-md-12 col-12 searchForm-btn-balancer pl-0"}
        >
          {" "}
          <button
            onClick={s.submit}
            type={"button"}
            id={"searchFormBusSubmit"}
            className={"btn btn-primary btn-block search-button "}
          >
            {" "}
            <span className={""}>{"ARA"}</span>{" "}
          </button>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
}
export function Car({ s, DateButton }) {
  return (
    <div
      id={"traditionalCarSearch"}
      className={"search-area car-search-area bus-search-form"}
    >
      {" "}
      <div className={"row mx-0"}>
        {" "}
        <div className={"col-lg-11 col-md-12 pr-0"} id={"carSearchDateDiv"}>
          {" "}
          <div className={"row m-0"}>
            {" "}
            <div className={"col-xl-6 col-lg-5 col-md-12"}>
              {" "}
              <div className={"row"}>
                {" "}
                <div
                  className={s.locationClass(
                    "col-md-6 col-12 search-col pickUpLoc pickUpDivSize pl-0",
                  )}
                >
                  {" "}
                  <img
                    width={"9"}
                    height={"11"}
                    loading={"lazy"}
                    alt={"map-marker"}
                    src={"./media/83-map-marker.svg"}
                  />
                  <label
                    style={{ display: "inline" }}
                    className={"pickUpLabel"}
                  >
                    {s.isToLocation
                      ? "Teslim Alma Yeri"
                      : "Teslim Alma & Teslim Etme Yeri"}
                  </label>{" "}
                  <input
                    {...s.field("car_from_text")}
                    style={{ width: "100%" }}
                    id={"car_from_text"}
                    type={"text"}
                    className={
                      "form-control searchBarInput autocomplete-car ets-MUST"
                    }
                    placeholder={"Ülke, Şehir, Havalimanı, Ofis"}
                    name={"pickup_location"}
                    data-search-parameter={"true"}
                    autoComplete={"off"}
                  />{" "}
                  <span className={"input-error d-none pt-1"}></span>{" "}
                </div>{" "}
                <div
                  className={s.locationClass(
                    "col-md-6 col-12 search-col dropOffLoc d-none",
                  )}
                >
                  {" "}
                  <label>
                    <img
                      width={"9"}
                      height={"11"}
                      loading={"lazy"}
                      alt={"map-marker"}
                      src={"./media/83-map-marker.svg"}
                    />
                    {"Teslim Etme Yeri"}
                  </label>{" "}
                  <input
                    {...s.field("car_to_text")}
                    style={{ width: "100%" }}
                    id={"car_to_text"}
                    type={"text"}
                    className={"form-control searchBarInput autocomplete-car"}
                    placeholder={"Ülke, Şehir, Havalimanı, Ofis"}
                    name={"dropoff_location"}
                    data-search-parameter={"true"}
                    autoComplete={"off"}
                  />{" "}
                  <span className={"input-error d-none pt-1"}></span>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col-xl-6 col-lg-7 col-md-12 col-12 pr-1 searchFormPickerAreaCar"
              }
            >
              {" "}
              <div className={"row"}>
                {" "}
                <div
                  className={
                    "col-md-4 col-8 datepicker-box checkIn-datepicker-car search-col pickup-date-wrapper"
                  }
                >
                  {" "}
                  <div className={"form-group"}>
                    {" "}
                    <label>
                      <img
                        loading={"lazy"}
                        className={"d-inline mr-1 calendar-icon"}
                        alt={"calendar"}
                        src={"./media/22-calendar.svg"}
                        height={"11"}
                        width={"10"}
                      />
                      {"Teslim Alma Tarihi"}
                    </label>{" "}
                    <div className={"datepicker-box-blank"}>
                      {" "}
                      <input type="hidden" id="pickUpDate" readOnly />
                      <DateButton id="pickUpDate" />{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
                <div
                  className={
                    "col-md-2 col-4 datepicker-box search-col datepicker-box-blank-first"
                  }
                >
                  {" "}
                  <div className={"form-group"}>
                    {" "}
                    <label className={"non-visible"}>
                      <img
                        className={"d-inline-block mr-1 calendar-icon"}
                        src={"./media/22-calendar.svg"}
                        alt={"calendar"}
                        loading={"lazy"}
                        width={"10"}
                        height={"11"}
                      />
                    </label>{" "}
                    <div className={"datepicker-box-blank carSearchInput"}>
                      {" "}
                      <input
                        {...s.field("pickUpTime")}
                        type={"text"}
                        className={"pickUpTime"}
                        id={"pickUpTime"}
                        name={"pickup_time"}
                        readOnly={true}
                      />{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
                <div
                  className={
                    "col-md-4 col-8 datepicker-box checkOut-datepicker-car search-col dropoff-date-wrapper"
                  }
                >
                  {" "}
                  <div className={"form-group"}>
                    {" "}
                    <label>
                      <img
                        loading={"lazy"}
                        className={"d-inline-block mr-1 calendar-icon"}
                        src={"./media/22-calendar.svg"}
                        alt={"calendar"}
                        height={"11"}
                        width={"10"}
                      />
                      {"Teslim Etme Tarihi"}
                    </label>{" "}
                    <div className={"datepicker-box-blank"}>
                      {" "}
                      <input type="hidden" id="dropOffDate" readOnly />
                      <DateButton id="dropOffDate" />{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
                <div className={"col-md-2 col-4 datepicker-box search-col"}>
                  {" "}
                  <div className={"form-group"}>
                    {" "}
                    <label className={"non-visible"}>
                      <img
                        className={"d-inline-block mr-1 calendar-icon"}
                        src={"./media/22-calendar.svg"}
                        alt={"calendar"}
                        loading={"lazy"}
                        width={"10"}
                        height={"11"}
                      />
                    </label>{" "}
                    <div className={"datepicker-box-blank carSearchInput"}>
                      {" "}
                      <input
                        {...s.field("dropOffTime")}
                        type={"text"}
                        className={"dropOffTime"}
                        id={"dropOffTime"}
                        name={"dropoff_time"}
                        readOnly={true}
                      />{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"col-lg-12 col-md-12 searchBar-additional"}>
              {" "}
              <div className={"row"}>
                {" "}
                <div className={"col-lg-4 col-md-4 col-12"}>
                  {" "}
                  <div className={"custom-control custom-checkbox mt-2"}>
                    {" "}
                    <input
                      {...s.field("isToLocation")}
                      type={"checkbox"}
                      className={"custom-control-input"}
                      id={"isToLocation"}
                      name={"isToLocation"}
                      data-search-parameter={"true"}
                    />{" "}
                    <label
                      className={"custom-control-label"}
                      htmlFor={"isToLocation"}
                    >
                      {"Aracı farklı bir yere teslim edeceğim."}
                    </label>{" "}
                  </div>{" "}
                </div>{" "}
                <div className={"col-md-4 col-12 driverAgeArea"}>
                  {" "}
                  <div className={"form-group mb-0 driverAgeAreaForm"}>
                    {" "}
                    <div className={"driver-type-input"}>
                      {" "}
                      <input type="hidden" id="driverAge" readOnly />{" "}
                      <a
                        onClick={s.chooseAge}
                        id={"selDriverAge"}
                        href={"#"}
                        className={"ub-select"}
                      >
                        {" "}
                        <label>{"Sürücünün Yaşı:"}</label> <span>{s.age}</span>
                        <img
                          className={"down-icon"}
                          alt={"angle-down"}
                          width={"13"}
                          height={"13"}
                          loading={"lazy"}
                          src={"./media/39-angle-down.png"}
                        />{" "}
                      </a>{" "}
                      <span
                        className={
                          "btn text-secondary custom-popover p-0 d-none d-md-inline-block"
                        }
                        title="Araç kiralama şirketleri, 30 yaş altı veya 65 yaş üstü sürücüler için ek ücretler uygulayabilir."
                        rel={"popover"}
                        data-original-title={""}
                      >
                        {" "}
                        <i className={"ubicon ubicon-info-circle"}></i>{" "}
                      </span>{" "}
                      <a
                        href={"#"}
                        className={
                          "btn text-secondary p-0 d-inline-block d-md-none"
                        }
                        data-toggle={"modal"}
                        data-target={"#driverAgeInfoModal"}
                      >
                        {" "}
                        <i className={"ubicon ubicon-info-circle"}></i>{" "}
                      </a>{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div
          className={"col-lg-1 col-md-12 col-12  pl-0 searchForm-btn-balancer"}
        >
          {" "}
          <button
            onClick={s.submit}
            type={"button"}
            id={"searchFormCarSubmit"}
            className={"btn btn-primary btn-block search-button"}
          >
            {" "}
            <span className={"searchForm-btn-mobile"}>{"ARAÇ ARA"}</span>{" "}
            <span className={"searchForm-btn-web"}>{"ARA"}</span>{" "}
          </button>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
}
export function Transfer({ s, DateButton }) {
  return (
    <div
      id={"traditionalTransferSearch"}
      className={"search-area transfer-search-area"}
    >
      {" "}
      <div className={"row mx-0"}>
        {" "}
        <div className={"col-lg-12 pl-0 searchRadios"}>
          {" "}
          <div className={"custom-control custom-radio custom-control-inline"}>
            {" "}
            <input
              {...s.field("airportTransfer")}
              type={"radio"}
              id={"airportTransfer"}
              name={"rbTransferSearchType"}
              className={"custom-control-input"}
              data-tab={"airportransfer"}
            />{" "}
            <label
              className={"custom-control-label"}
              htmlFor={"airportTransfer"}
            >
              {" "}
              <span>{"Havalimanı"}</span>{" "}
              <img
                width={"12"}
                alt={"transfer"}
                loading={"lazy"}
                src={"./media/85-transfer-ok.svg"}
              />{" "}
              <span>{"Otel"}</span>{" "}
            </label>{" "}
          </div>{" "}
          <div className={"custom-control custom-radio custom-control-inline"}>
            {" "}
            <input
              {...s.field("hotelTransfer")}
              type={"radio"}
              id={"hotelTransfer"}
              name={"rbTransferSearchType"}
              className={"custom-control-input"}
              data-tab={"hoteltransfer"}
            />{" "}
            <label className={"custom-control-label"} htmlFor={"hotelTransfer"}>
              {" "}
              <span>{"Otel"}</span>{" "}
              <img
                width={"12"}
                alt={"transfer"}
                loading={"lazy"}
                src={"./media/85-transfer-ok.svg"}
              />{" "}
              <span>{"Havalimanı"}</span>{" "}
            </label>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <div className={"row mx-0"}>
        {" "}
        <div className={"col-lg-10 pr-0 pl-0"}>
          {" "}
          <div className={"row m-0"}>
            {" "}
            <div
              className={
                "col-lg-3 col-md-6 col-12 search-col search-col-mobile-from"
              }
            >
              {" "}
              <img
                width={"9"}
                height={"11"}
                loading={"lazy"}
                alt={"map-marker"}
                src={"./media/83-map-marker.svg"}
              />
              <label style={{ display: "inline" }}>{"Nereden"}</label>{" "}
              <div className={"position-relative"}>
                {" "}
                <input
                  {...s.field("transferFromAutoComplete")}
                  id={"transferFromAutoComplete"}
                  type={"text"}
                  className={
                    "form-control searchBarInput autocomplete-transfer ets-MUST ui-autocomplete-input"
                  }
                  placeholder={s.reverse ? "Otel" : "Havalimanı"}
                  name={"transferFromAutoComplete"}
                  data-search-parameter={"true"}
                  autoComplete={"off"}
                  data-type={""}
                />{" "}
                <div
                  {...s.swapButton}
                  className={"exchangeIcon"}
                  data-cursor={"on"}
                >
                  {" "}
                  <img
                    width={"24"}
                    height={"24"}
                    alt={"transfer"}
                    loading={"lazy"}
                    src={
                      s.mobile
                        ? "./media/78-exchange-responsive.svg"
                        : "./media/41-exchange.svg"
                    }
                    className={"exchangeTransfer"}
                  />{" "}
                </div>{" "}
                <span className={"input-error d-none"}></span>{" "}
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col-lg-3 col-md-6 col-12 search-col search-col-mobile"
              }
            >
              {" "}
              <label>
                <img
                  width={"9"}
                  height={"11"}
                  loading={"lazy"}
                  alt={"map-marker"}
                  src={"./media/83-map-marker.svg"}
                />
                {"Nereye"}
              </label>{" "}
              <input
                {...s.field("transferToAutoComplete")}
                id={"transferToAutoComplete"}
                type={"text"}
                className={
                  "form-control searchBarInput autocomplete-transfer-hotel ets-MUST ui-autocomplete-input"
                }
                placeholder={s.reverse ? "Havalimanı" : "Otel"}
                name={"transferToAutoComplete"}
                data-search-parameter={"true"}
                autoComplete={"off"}
                data-type={""}
              />{" "}
              <span className={"input-error d-none"}></span>{" "}
            </div>{" "}
            <div
              className={
                "col-lg-6 col-md-12 col-12 searchFormPickerAreaTransfer pl-0"
              }
            >
              {" "}
              <div className={"row"}>
                {" "}
                <div
                  className={
                    "col-md-4 col-8 datepicker-box checkIn-datepicker-transfer datepicker-transfer-go search-col"
                  }
                >
                  {" "}
                  <div className={"form-group"}>
                    {" "}
                    <label>
                      <img
                        className={"d-inline-block mr-1"}
                        src={"./media/22-calendar.svg"}
                        alt={"calendar"}
                        height={"11"}
                        width={"10"}
                      />
                      {"Gidiş"}
                    </label>{" "}
                    <div className={"datepicker-box-blank"}>
                      {" "}
                      <input
                        type="hidden"
                        id="transferDepartureDate"
                        readOnly
                      />
                      <DateButton id="transferDepartureDate" />{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
                <div
                  className={
                    "col-md-2 col-4 datepicker-box checkIn-datepicker-transfer checkIn-datepicker-transfer-time search-col"
                  }
                >
                  {" "}
                  <div className={"form-group"}>
                    {" "}
                    <label className={"non-visible"}>
                      <img
                        className={"d-inline-block mr-1"}
                        src={"./media/22-calendar.svg"}
                        alt={"calendar"}
                        height={"11"}
                        width={"10"}
                      />
                      {"Gidiş"}
                    </label>{" "}
                    <div className={"datepicker-box-blank transfer-time-input"}>
                      {" "}
                      <input
                        {...s.field("pickUpTimeTransfer")}
                        type={"text"}
                        className={"pickUpTimeTransfer"}
                        id={"pickUpTimeTransfer"}
                        name={"pickuptime"}
                        readOnly={true}
                      />{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
                <div
                  className={
                    "col-md-6 transfer-turn-item checkOut-datepicker-transfer p-0"
                  }
                >
                  {" "}
                  <div
                    className={s.locationClass(
                      "datepicker-box datepicker-transfer-turn search-col col-8 no-turn",
                    )}
                  >
                    {" "}
                    <div className={"form-group"}>
                      {" "}
                      <label>
                        <img
                          className={"d-inline-block mr-1"}
                          src={"./media/22-calendar.svg"}
                          alt={"calendar"}
                          height={"11"}
                          width={"10"}
                        />
                        {"Dönüş"}
                      </label>{" "}
                      <div className={"datepicker-box-blank"}>
                        {" "}
                        <input type="hidden" id="transferReturnDate" readOnly />
                        <DateButton id="transferReturnDate" />{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                  <div
                    className={s.locationClass(
                      "datepicker-box checkOut-datepicker-transfer-time search-col dropOffTransferDiv d-none",
                    )}
                    style={{}}
                  >
                    {" "}
                    <div className={"form-group"}>
                      {" "}
                      <label className={"non-visible"}>
                        <img
                          className={"d-inline-block mr-1"}
                          src={"./media/22-calendar.svg"}
                          alt={"calendar"}
                          height={"11"}
                          width={"10"}
                        />
                        {"Dönüş"}
                      </label>{" "}
                      <div
                        className={"datepicker-box-blank transfer-time-input"}
                      >
                        {" "}
                        <input
                          {...s.field("dropOffTimeTransfer")}
                          type={"text"}
                          className={"dropOffTimeTransfer"}
                          id={"dropOffTimeTransfer"}
                          readOnly={true}
                          name={"dropOffTimeTransfer"}
                        />{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div className={"col-lg-2 transferRight pl-0"}>
          {" "}
          <div className={"row m-0"}>
            {" "}
            <div
              className={
                "col-lg-7 col-md-4 col-sm-12 col-xs-12 col-12 search-col transferNumber"
              }
            >
              {" "}
              <label>{"Yolcular"}</label>{" "}
              <div className={"passenger-search-list  text-left pl-1"}>
                {" "}
                <a onClick={s.passengers} href={"#"}>
                  {" "}
                  <span className={"totalPassengerCountTransfer"}>
                    {s.total}
                  </span>{" "}
                  <span className={"totalPassengerLabel"}>{"Yolcu"}</span>{" "}
                  <img
                    style={{ display: "inline-block", marginRight: "5px" }}
                    className={"down-icon "}
                    loading={"lazy"}
                    width={"13"}
                    height={"13"}
                    alt={"angle-down"}
                    src={"./media/39-angle-down.png"}
                  />{" "}
                </a>{" "}
                <div
                  className={
                    s.popup === "passengers"
                      ? "passenger-list"
                      : "passenger-list d-none"
                  }
                  data-opened={"0"}
                >
                  {" "}
                  <span className={"passenger-list-title"}>
                    {" "}
                    <label>{"Yolcular"}</label>{" "}
                    <button
                      onClick={s.close}
                      type={"button"}
                      className={"close passenger-list-close btn-close-mobile"}
                      aria-label={"Close"}
                    >
                      {"×"}
                    </button>{" "}
                  </span>{" "}
                  <div className={"passenger-list-inner"}>
                    {" "}
                    <div className={"passenger-row"}>
                      {" "}
                      <div className={"passenger-row-grid"}>
                        {" "}
                        <label className={"text-left pt-2"}>
                          {"Yetişkin (12+)"}
                        </label>{" "}
                        <div className={"passenger-count-buttons"}>
                          {" "}
                          <div {...s.counter("ADULT_transfer", -1)}>
                            {" "}
                            <span className={"input-group-text"}>
                              <i
                                className={"csprite bg-bg_minus m-auto"}
                                aria-hidden={"true"}
                              ></i>
                            </span>{" "}
                          </div>{" "}
                          <input
                            {...s.field("ADULT_transfer")}
                            type={"text"}
                            className={
                              "form-control passengerCountInput text-center"
                            }
                            name={"ADULT_transfer"}
                            readOnly={true}
                            autoComplete={"off"}
                            data-search-parameter={"true"}
                          />{" "}
                          <div {...s.counter("ADULT_transfer", 1)}>
                            {" "}
                            <span className={"input-group-text"}>
                              <i
                                className={"csprite bg-bg_plus m-auto"}
                                aria-hidden={"true"}
                              ></i>
                            </span>{" "}
                          </div>{" "}
                        </div>{" "}
                      </div>{" "}
                    </div>{" "}
                    <div className={"passenger-row"}>
                      {" "}
                      <div className={"passenger-row-grid"}>
                        {" "}
                        <label className={"text-left pt-2"}>
                          {"Çocuk (2 - 11)"}
                        </label>{" "}
                        <div className={"passenger-count-buttons"}>
                          {" "}
                          <div {...s.counter("CHILD_transfer", -1)}>
                            {" "}
                            <span className={"input-group-text"}>
                              <i
                                className={"csprite bg-bg_minus m-auto"}
                                aria-hidden={"true"}
                              ></i>
                            </span>{" "}
                          </div>{" "}
                          <input
                            {...s.field("CHILD_transfer")}
                            type={"text"}
                            className={
                              "form-control passengerCountInput text-center"
                            }
                            name={"CHILD_transfer"}
                            readOnly={true}
                            autoComplete={"off"}
                            data-search-parameter={"true"}
                          />{" "}
                          <div {...s.counter("CHILD_transfer", 1)}>
                            {" "}
                            <span className={"input-group-text"}>
                              <i
                                className={"csprite bg-bg_plus m-auto"}
                                aria-hidden={"true"}
                              ></i>
                            </span>{" "}
                          </div>{" "}
                        </div>{" "}
                      </div>{" "}
                    </div>{" "}
                    <div className={"passenger-row"}>
                      {" "}
                      <div className={"passenger-row-grid"}>
                        {" "}
                        <label className={"text-left pt-2"}>
                          {"Bebek (0 - 2)"}
                        </label>{" "}
                        <div className={"passenger-count-buttons"}>
                          {" "}
                          <div {...s.counter("INFANT_transfer", -1)}>
                            {" "}
                            <span className={"input-group-text"}>
                              <i
                                className={"csprite bg-bg_minus m-auto"}
                                aria-hidden={"true"}
                              ></i>
                            </span>{" "}
                          </div>{" "}
                          <input
                            {...s.field("INFANT_transfer")}
                            type={"text"}
                            className={
                              "form-control passengerCountInput text-center"
                            }
                            name={"INFANT_transfer"}
                            readOnly={true}
                            autoComplete={"off"}
                            data-search-parameter={"true"}
                          />{" "}
                          <div {...s.counter("INFANT_transfer", 1)}>
                            {" "}
                            <span className={"input-group-text"}>
                              <i
                                className={"csprite bg-bg_plus m-auto"}
                                aria-hidden={"true"}
                              ></i>
                            </span>{" "}
                          </div>{" "}
                        </div>{" "}
                      </div>{" "}
                    </div>{" "}
                    <div className={"passenger-error d-none"}></div>{" "}
                  </div>{" "}
                  <div className={"passenger-close-row"}>
                    {" "}
                    <button
                      onClick={s.close}
                      className={"btn btn-primary btn-close-mobile"}
                    >
                      {" Uygula"}
                    </button>{" "}
                  </div>{" "}
                </div>
              </div>{" "}
            </div>{" "}
            <div
              className={
                "col-lg-5 search-col transferButtonArea search-col-mobile-button p-0"
              }
            >
              {" "}
              <button
                onClick={s.submit}
                type={"button"}
                id={"searchFormTransfer"}
                className={"btn btn-primary btn-block search-button "}
              >
                {" "}
                <span>{"ARA"}</span>{" "}
              </button>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
}
export function CampaignFrame({ mobile, children, change, filter }) {
  return (
    <div className={"campaignsLanding"}>
      {" "}
      <div
        className={"row hpCampaignRow hpCampaignRowIndex"}
        id={"all-campaign"}
      >
        {" "}
        <div className={"col-md-12"}>
          {" "}
          <div className={"campainTitles"}>
            {" "}
            <h2 className={"homepageRowHeader"}>{"Kampanyalar"}</h2>
            {mobile && (
              <a
                className={"homepageRowAllLink"}
                href={"https://www.ucuzabilet.com/kampanyalar/#flight"}
                title={"Tüm Kampanyalar"}
              >
                {" "}
                <span>{"Tüm Kampanyalar"}</span>{" "}
                <img
                  alt={""}
                  width={"16"}
                  height={"17"}
                  loading={"lazy"}
                  src={"./media/32-arrow-right-blue.svg"}
                />{" "}
              </a>
            )}{" "}
          </div>{" "}
          <div className={"row"}>
            {" "}
            <div className={"col-md-10 pl-0 pr-0 mb-3"}>
              {" "}
              <ul className={"nav nav-pills nav-fill nav-filter"}>
                <li
                  onClick={() => change("all")}
                  id={"all-button"}
                  className={"nav-item travels-custom-title nav-filter-item"}
                  data-filter={"all"}
                >
                  {" "}
                  <a
                    className={
                      filter === "all"
                        ? "nav-link-campaign active"
                        : "nav-link-campaign"
                    }
                    href={"#"}
                  >
                    {" Tümü"}
                  </a>{" "}
                </li>
                <li
                  onClick={() => change("flight-campaign")}
                  id={"flight-button"}
                  className={"nav-item travels-custom-title nav-filter-item"}
                  data-filter={"flight-campaign"}
                >
                  {" "}
                  <a
                    className={
                      filter === "flight-campaign"
                        ? "nav-link-campaign active"
                        : "nav-link-campaign"
                    }
                    href={"#"}
                  >
                    {" Uçak"}
                  </a>{" "}
                </li>
                <li
                  onClick={() => change("hotel-campaign")}
                  id={"hotel-button"}
                  className={"nav-item travels-custom-title nav-filter-item"}
                  data-filter={"hotel-campaign"}
                >
                  {" "}
                  <a
                    className={
                      filter === "hotel-campaign"
                        ? "nav-link-campaign active"
                        : "nav-link-campaign"
                    }
                    href={"#"}
                  >
                    {" Otel"}
                  </a>{" "}
                </li>
                <li
                  onClick={() => change("bus-campaign")}
                  id={"bus-button"}
                  className={"nav-item travels-custom-title nav-filter-item"}
                  data-filter={"bus-campaign"}
                >
                  {" "}
                  <a
                    className={
                      filter === "bus-campaign"
                        ? "nav-link-campaign active"
                        : "nav-link-campaign"
                    }
                    href={"#"}
                  >
                    {" Otobüs"}
                  </a>{" "}
                </li>
                <li
                  onClick={() => change("car-campaign")}
                  id={"car-button"}
                  className={"nav-item travels-custom-title nav-filter-item"}
                  data-filter={"car-campaign"}
                >
                  {" "}
                  <a
                    className={
                      filter === "car-campaign"
                        ? "nav-link-campaign active"
                        : "nav-link-campaign"
                    }
                    href={"#"}
                  >
                    {" Araç"}
                  </a>{" "}
                </li>
                <li
                  onClick={() => change("transfer-campaign")}
                  id={"transfer-button"}
                  className={"nav-item travels-custom-title nav-filter-item"}
                  data-filter={"transfer-campaign"}
                >
                  {" "}
                  <a
                    className={
                      filter === "transfer-campaign"
                        ? "nav-link-campaign active"
                        : "nav-link-campaign"
                    }
                    href={"#"}
                  >
                    {" Transfer"}
                  </a>{" "}
                </li>
              </ul>{" "}
            </div>{" "}
            {!mobile && (
              <div className={"col-md-2"}>
                {" "}
                <a
                  className={"homepageRowAllLink"}
                  href={"https://www.ucuzabilet.com/kampanyalar/#all"}
                  title={"Tüm Kampanyalar"}
                >
                  {" "}
                  <span>{"Tüm Kampanyalar"}</span>{" "}
                  <img
                    alt={""}
                    width={"16"}
                    height={"17"}
                    loading={"lazy"}
                    src={"./media/32-arrow-right-blue.svg"}
                  />{" "}
                </a>{" "}
              </div>
            )}{" "}
          </div>{" "}
          <div className={"position-relative"}> {children} </div>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
}
export function Body({ mobile, graph, promotions, faq, visit, send, reset }) {
  return (
    <div className={"container landing-page pwa"}>
      {" "}
      <nav>
        {" "}
        <ol className={"breadcrumb"}>
          <li className={"breadcrumb-item"}>
            {" "}
            <a href={"https://www.ucuzabilet.com/"} title={"Ucuzabilet"}>
              {" Ucuzabilet"}
            </a>{" "}
          </li>
          <li className={"breadcrumb-item"}>
            <a href={"https://www.ucuzabilet.com/"} title={"Uçak Bileti"}>
              {"Uçak Bileti"}
            </a>
          </li>
          <li className={"breadcrumb-item"}>
            {" "}
            <a href={"https://www.ucuzabilet.com/antalya-ucak-bileti"}>
              {" Antalya Uçak Bileti"}
            </a>{" "}
          </li>
          <li className={"breadcrumb-item active"}>
            {" İstanbul - Antalya Uçak Bileti"}
          </li>
        </ol>{" "}
      </nav>{" "}
      <aside> {promotions} </aside>{" "}
      <aside>
        {" "}
        <div className={"row"}> {graph} </div>{" "}
      </aside>{" "}
      <aside>
        {" "}
        <div className={"row"}>
          {" "}
          <div className={"col-lg-12 col-md-12 mb-3"}>
            {" "}
            <div className={"card-header card-header-landing"}>
              {" "}
              <h2>{"İstanbul ✈ Antalya Uçuş Bilgileri"}</h2>{" "}
            </div>{" "}
            <div className={"table-responsive flight-details-table"}>
              {" "}
              <table
                style={{ height: "100%", maxWidth: "100%" }}
                className={"table"}
              >
                <tbody>
                  <tr className={"flight-details-white-row row ml-0"}>
                    <td className={"col-4"}>{"Ort. Uçuş Süresi"}</td>
                    <td className={"col-8 text-left"}>{" 1sa 10dk"}</td>
                  </tr>
                  <tr className={"flight-details-white-row row ml-0"}>
                    <td className={"col-4"}>{" Kalkış"}</td>
                    <td className={"col-8 text-left"}>
                      {" "}
                      <a href={"https://www.ucuzabilet.com/ataturk-havalimani"}>
                        {" İstanbul Havalimanı"}
                      </a>{" "}
                    </td>
                  </tr>
                  <tr className={"flight-details-white-row row ml-0"}>
                    <td className={"col-4"}>{"Varış"}</td>
                    <td className={"col-8 text-left"}>
                      {" "}
                      <a href={"https://www.ucuzabilet.com/antalya-havalimani"}>
                        {" Antalya"}
                      </a>{" "}
                    </td>
                  </tr>
                  <tr className={"flight-details-white-row row ml-0"}>
                    <td className={"col-4"}>{" En Ucuz Uçuş Fiyatı"}</td>
                    <td className={"col-8 text-left"}>
                      {" "}
                      <a
                        href={
                          "https://www.ucuzabilet.com/istanbul-antalya-ucak-bileti"
                        }
                      >
                        <Money amount={1454.99} precise />
                      </a>{" "}
                    </td>
                  </tr>
                  <tr className={"flight-details-white-row row ml-0"}>
                    <td className={"col-4"}>{"Hava Yolları"}</td>
                    <td className={"col-8 text-left"}>
                      {" "}
                      <a href={"https://www.ucuzabilet.com/pegasus"}>
                        {" Pegasus "}
                      </a>
                      {" , "}
                      <a href={"https://www.ucuzabilet.com/ajet"}>{" AJet"}</a>
                      {" , "}
                      <a href={"https://www.ucuzabilet.com/thy"}>
                        {" Türk Hava Yolları"}
                      </a>{" "}
                    </td>
                  </tr>
                </tbody>
              </table>{" "}
            </div>{" "}
          </div>{" "}
          <FareComparison />
          <DirectFlights />
          <ActiveAirlines />
          <FlightServices />
          <CheapestFlights />
          <FastestFlights />
          <AirportComparison />
          <div className={"col-md-12 mt-1 mb-3 cheapestFromTo"}>
            {" "}
            <div
              id={"cf-search-domestic-from"}
              className={"cheapest-flight-area"}
              data-direction={"domestic"}
            >
              {" "}
              <div className={"card-header"}>
                {" "}
                <h2>{"İstanbul - Antalya Uçak Biletleri"}</h2>{" "}
              </div>{" "}
              <div className={"card-body p-0"}>
                {" "}
                <table className={"table table-sm table-fixed "}>
                  <thead>
                    <tr>
                      <th>{"Rota"}</th>
                      <th>{"Tarih"}</th>
                      <th>{"Havayolu"}</th>
                      <th>{"Fiyat"}</th>
                    </tr>
                  </thead>
                  <Tickets table={0} mobile={mobile} visit={visit} />
                </table>{" "}
              </div>{" "}
            </div>
          </div>{" "}
          <div className={"col-md-12 mb-3 mt-1 cheapestFromTo"}>
            {" "}
            <div
              id={"cf-search-international-to"}
              className={"cheapest-flight-area"}
              data-direction={"international"}
            >
              {" "}
              <div className={"card-header"}>
                {" "}
                <h2>{"Ucuz İstanbul Kalkışlı Yurt İçi Uçak Biletleri"}</h2>{" "}
              </div>{" "}
              <div className={"card-body p-0"}>
                {" "}
                <table className={"table table-sm table-fixed"}>
                  <thead>
                    <tr>
                      <th>{"Rota"}</th>
                      <th>{"Tarih"}</th>
                      <th>{"Havayolu"}</th>
                      <th>{"Fiyat"}</th>
                    </tr>
                  </thead>
                  <Tickets table={1} mobile={mobile} visit={visit} />
                </table>{" "}
              </div>{" "}
            </div>
          </div>{" "}
          <div className={"col-md-12 mt-1 mb-3 cheapestFromTo"}>
            {" "}
            <div
              id={"cf-search-domestic-from"}
              className={"cheapest-flight-area"}
              data-direction={"domestic"}
            >
              {" "}
              <div className={"card-header"}>
                {" "}
                <h2>{"Ucuz Antalya Kalkışlı Yurt İçi Uçak Biletleri"}</h2>{" "}
              </div>{" "}
              <div className={"card-body p-0"}>
                {" "}
                <table className={"table table-sm table-fixed"}>
                  <thead>
                    <tr>
                      <th>{"Rota"}</th>
                      <th>{"Tarih"}</th>
                      <th>{"Havayolu"}</th>
                      <th>{"Fiyat"}</th>
                    </tr>
                  </thead>
                  <Tickets table={2} mobile={mobile} visit={visit} />
                </table>{" "}
              </div>{" "}
            </div>
          </div>{" "}
          <div className={"col-md-12 mt-1 mb-3 cheapestFromTo"}>
            {" "}
            <div
              id={"cf-search-international-from"}
              className={"cheapest-flight-area"}
              data-direction={"international"}
            >
              {" "}
              <div className={"card-header"}>
                {" "}
                <h2>{"Alternatif Uçuşlar"}</h2>{" "}
              </div>{" "}
              <div className={"card-body p-0"}>
                {" "}
                <table className={"table table-sm table-fixed"}>
                  <thead>
                    <tr>
                      <th>{"Rota"}</th>
                      <th>{"Tarih"}</th>
                      <th>{"Havayolu"}</th>
                      <th>{"Fiyat"}</th>
                    </tr>
                  </thead>
                  <Tickets table={3} mobile={mobile} visit={visit} />
                </table>{" "}
              </div>{" "}
            </div>
          </div>{" "}
        </div>{" "}
      </aside>{" "}
      <aside className={"pt-3"}>
        {" "}
        <h3 className={"landingCityTitle landingLocationMappingTitle"}>
          {" "}
          <span>{"Antalya"}</span>
          {" İçin Alternatif Seyahat Seçenekleri"}
        </h3>{" "}
        <div className={"row landingLocationMapping"}>
          {" "}
          <div className={"col-md-6"}>
            {" "}
            <a
              className={"landingLocationMappingButton"}
              href={
                "https://www.ucuzabilet.com/arac-kiralama/antalya-havalimani-arac-kiralama"
              }
            >
              {" "}
              <div className={"landingLocationMappingItem"}>
                {" "}
                <div className={"location"}>
                  {" "}
                  <img
                    alt={""}
                    loading={"lazy"}
                    src={"./media/57-landing-location-icon.svg"}
                  />{" "}
                  <div>
                    {" "}
                    <span className={"location-name"}>
                      {"Antalya Havalimanı İç Hatlar Terminali (AYT)"}
                    </span>{" "}
                    <span className={"product-type"}>
                      {" Araç Kiralama"}
                    </span>{" "}
                  </div>{" "}
                </div>{" "}
                <div className={"price"}>
                  {" "}
                  <Money amount={1705} />
                  {"den itibaren"}
                </div>{" "}
              </div>{" "}
            </a>{" "}
          </div>{" "}
          <div className={"col-md-6"}>
            {" "}
            <a
              className={"landingLocationMappingButton"}
              href={"https://www.ucuzabilet.com/otel/Antalya-Otelleri"}
            >
              {" "}
              <div className={"landingLocationMappingItem"}>
                {" "}
                <div className={"location"}>
                  {" "}
                  <img
                    alt={""}
                    loading={"lazy"}
                    src={"./media/57-landing-location-icon.svg"}
                  />{" "}
                  <div>
                    {" "}
                    <span className={"location-name"}>
                      {"Antalya Otelleri"}
                    </span>{" "}
                    <span className={"product-type"}> </span>{" "}
                  </div>{" "}
                </div>{" "}
                <div className={"price"}>
                  {" "}
                  <i className={"csprite bg-buyutec_alt"}></i>{" "}
                </div>{" "}
              </div>{" "}
            </a>{" "}
          </div>{" "}
        </div>{" "}
      </aside>{" "}
      <div className={"row homepageMobileArea mx-0 carFromArea"}>
        {" "}
        <div className={"col-md-3 hpMobileImageArea"}>
          {" "}
          <img
            loading={"lazy"}
            width={"260"}
            height={"263"}
            alt={"mobile application"}
            src={"./media/61-ubMobileAppFlightTr.webp"}
          />{" "}
        </div>{" "}
        <div
          style={{ marginRight: "-15px" }}
          className={"col-md-9 hpMobileFormArea col-lg-6"}
        >
          {" "}
          <div className={"mobileFlex"}>
            {" "}
            <div className={"mobileAreaHeader"}>
              {"Ucuzabilet Mobil uygulamasını şimdi indirin!"}
            </div>{" "}
            <form
              onSubmit={send}
              id={"appSubscriptionForm"}
              className={"form-group"}
            >
              {" "}
              <span>
                {
                  "E-posta adresinizi veya cep telefonunuzu paylaşın, uygulama bağlantısını email olarak veya sms yoluyla size gönderelim."
                }
              </span>{" "}
              <input
                id={"tbappsubscribe"}
                type={"text"}
                name={"appsubscribe"}
                className={"form-control"}
                placeholder={"E-posta veya Cep Numarası"}
                title={"5xx xxx xx xx"}
              />{" "}
              <div className={"mobileSend mt-2"}>
                <button
                  data-button="on"
                  id={"btnAppSubscribeCar"}
                  type={"submit"}
                >
                  {"GÖNDER"}
                </button>
              </div>{" "}
              <div className={"smallNotification"}>
                {
                  "İletişim bilgilerinizi yalnızca uygulamanın bağlantısını göndermek için kullanacağız."
                }
              </div>{" "}
            </form>{" "}
            <div id={"appSubscriptionResult"}>
              {" "}
              <div className={"operation operation-success d-none"}>
                {" "}
                <i
                  className={"fa fa-check-circle"}
                  aria-hidden={"true"}
                ></i>{" "}
                <p>{"Uygulama indirme bağlantısı gönderilmiştir."}</p>{" "}
              </div>{" "}
              <div className={"operation operation-fail d-none"}>
                {" "}
                <i
                  className={"fa fa-exclamation-circle"}
                  aria-hidden={"true"}
                ></i>{" "}
                <p>
                  {"Günlük uygulama bağlantısı gönderim miktarını aştınız."}
                </p>{" "}
                <button onClick={reset} id={"btnRetryAppSubscribe"}>
                  {"TEKRAR DENE"}
                </button>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"pb-2 mobileAppArea"}>
              {" "}
              <a
                href={
                  "https://play.google.com/store/apps/details?id=com.ucuzabilet"
                }
                rel={"nofollow noopener"}
                target={"_blank"}
                className={"mr-1"}
              >
                {" "}
                <img
                  alt={"mobile"}
                  width={"150"}
                  height={"35"}
                  loading={"lazy"}
                  src={"./media/58-googleplay.svg"}
                  className={"mt-2 apps-mobile"}
                />{" "}
              </a>{" "}
              <a
                href={
                  "https://itunes.apple.com/tr/app/ucuzabilet-ucak-bileti-fiyatlar/id942464034?mt=8"
                }
                rel={"nofollow noopener"}
                target={"_blank"}
                className={"mr-1"}
              >
                {" "}
                <img
                  alt={"mobile"}
                  width={"150"}
                  height={"35"}
                  loading={"lazy"}
                  src={"./media/59-appstore.svg"}
                  className={"mt-2 apps-mobile"}
                />{" "}
              </a>{" "}
              <a
                href={"https://appgallery.huawei.com/app/C102353775"}
                rel={"nofollow noopener"}
                target={"_blank"}
              >
                {" "}
                <img
                  alt={"mobile"}
                  width={"150"}
                  height={"35"}
                  loading={"lazy"}
                  src={"./media/60-appgallery.svg"}
                  className={"mt-2 apps-mobile"}
                />{" "}
              </a>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div className={"col-md-3 browserBorderLeft hpMobileQrArea"}>
          {" "}
          <div className={"qr-code-car my-2"}>
            {" "}
            <span className={"qrcode-span"}>
              {"Uygulamayı, aşağıda bulunan QR Kodu okutarak indirebilirsiniz."}
            </span>{" "}
            <img
              className={"mx-3 mt-2 qr-mobile"}
              alt={"mobile"}
              width={"100"}
              height={"100"}
              loading={"lazy"}
              src={"./media/62-mobil-app-qr.webp"}
            />{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <section>
        {" "}
        <article>
          {" "}
          <div className={"row"}>
            {" "}
            <div className={"col-lg-12 col-md-12"}>
              {" "}
              <div
                id={"contentText"}
                className={
                  "content-area content-area-landing landing-text-area mb-3"
                }
              >
                {" "}
                <div className={"mb-3"}>
                  {" "}
                  <h3>{"İstanbul ✈ Antalya Uçak Bileti"}</h3> <p></p>
                  <p className={"Default"}>
                    <span lang={"EN-US"}>
                      {
                        "İstanbul’dan Antalya’ya her gün ortalama 38 kez uçuş düzenleniyor. "
                      }
                    </span>
                    <span lang={"EN-US"}>
                      <span>
                        {"S"}
                        <span>
                          {"iz de hemen uçak biletinizi alıp"}
                          <span>
                            {
                              ", İstanbul’dan ortalama 1 saat süren uçuş yolculuğunun ardından Antalya "
                            }
                            <span>
                              {"Havalimanı’na inebilirsiniz"}
                              <span>{"."}</span>
                            </span>
                          </span>
                        </span>
                      </span>
                    </span>
                    <span lang={"EN-US"}>
                      <span></span>
                    </span>
                  </p>
                  <p></p>{" "}
                </div>{" "}
                <div className={"mb-3"}>
                  {" "}
                  <h3>{"İstanbul Antalya Uçuşu Hakkında Bilgiler"}</h3> <p></p>
                  <p className={"Default"}></p>
                  <ul>
                    <li>
                      <span>
                        {
                          "İstanbul - Antalya arası ortalama 440 mil olup, uçuş süresi ortalama 1 saat sürüyor."
                        }
                      </span>
                      <br />
                    </li>
                    <li>
                      <span>
                        {
                          "Antalya Havalimanı şehir merkezine 10 km mesafede yer alıyor."
                        }
                      </span>
                      <br />
                    </li>
                    <li>
                      <span>{"Antalya’da "}</span>
                      <span>{" "}</span>
                      <span>
                        {
                          "Kemer, Konyaaltı, Kaş, Manavgat, Alanya gibi gibi yerlere kolay ulaşım için şehir merkezine giden servis hizmetini kullanmanın yanı sıra, havalimanından araç kiralamak ya da havalimanı çıkışında taksi bulmak da mümkün."
                        }
                      </span>
                      <span>{"  "}</span>
                      <br />
                    </li>
                  </ul>
                  <p></p> <p></p> <h3>{"İstanbul Antalya Ucuz Uçak Bileti"}</h3>{" "}
                  <p></p>
                  <p className={"Default"}>
                    <span lang={"EN-US"}>
                      {
                        "Seyahatiniz için en ucuz uçak biletlerini bu ekranda kolaylıkla bulabilirsiniz. Türk Hava Yolları, Pegasus, Onur Air, Sunexpress, Atlasglobal ve BoraJet hava yollarının İstanbul - Antalya uçuşlarının fiyatlarını görmek için panelden hemen uçuş günlerinizi seçin."
                      }
                    </span>
                  </p>
                  <p> </p>
                  <p className={"Default"}>
                    <span lang={"EN-US"}>
                      {
                        "Seçtiğiniz uçuş günlerine göre İstanbul - Antalya arası tüm uçak seferlerini, kalkış - iniş saatlerini ve uçak bileti fiyatlarını görüntüleyebilirsiniz. Uçuşları en ucuz fiyattan başlayarak sıralayabilir; İstanbul - Antalya uçuşlarının kampanyalı biletlerini bulabilirsiniz. Aktarmasız tek yön ve gidiş - dönüş uçuşlar için size en uygun bileti dakikalar içinde satın alabilirsiniz. Seyahatinizi planlarken en uygun biletlerle hem bütçenizden hem de zamandan tasarruf edebilirsiniz."
                      }
                      <span></span>
                    </span>
                  </p>
                  <p></p>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </article>{" "}
      </section>{" "}
      <article>
        {" "}
        <div className={"row"}>
          {" "}
          <div className={"col-lg-12 col-sm-12 mt-3"} id={"landingQuestions"}>
            {" "}
            <h3 className={"question-header"}>
              {" "}
              <b>{" İstanbul - Antalya Uçak Bileti "}</b>
              {" Hakkında Sıkça Sorulan Sorular"}
            </h3>{" "}
            <div id={"question-content"} className={"content-area"}>
              {" "}
              <div {...faq(0)} className={"question"} data-cursor={"on"}>
                {" "}
                <p>
                  {" "}
                  <strong>
                    {" İstanbul-Antalya Uçak Bileti Ne Kadar?"}
                  </strong>{" "}
                </p>{" "}
                <span className={"plus-icon"}>{"+"}</span>{" "}
              </div>{" "}
              <div className={"answer"}>
                {" "}
                <p> </p>
                <p
                  style={{
                    margin: "0in",
                    fontFamily: "Calibri",
                    fontSize: "11pt",
                  }}
                >
                  {
                    "İstanbul- Antalya uçak bileti fiyatları sezona, haftanın gününe ve seyahat tarihine göre farklılık gösterebilir. Ortalama fiyatlar "
                  }
                  <span className={"currencyChangeArea "}>
                    <i className={"integers"}>{"1.454"}</i>{" "}
                    <i className={"currency"}>{"TL"}</i>
                  </span>
                  {" ile "}
                  <span className={"currencyChangeArea "}>
                    <i className={"integers"}>{"3.724"}</i>{" "}
                    <i className={"currency"}>{"TL"}</i>
                  </span>
                  {" arasında değişiklik gösteriyor. "}
                </p>
                <p
                  style={{
                    margin: "0in",
                    fontFamily: "Calibri",
                    fontSize: "11pt",
                  }}
                >
                  {
                    "İstanbul-Antalya uçak biletlerinde yaz sezonunda ortalama fiyat "
                  }
                  <span className={"currencyChangeArea "}>
                    <i className={"integers"}>{"1.706"}</i>{" "}
                    <i className={"currency"}>{"TL"}</i>
                  </span>
                  {" iken, kış sezonunda ortama fiyat "}
                  <span className={"currencyChangeArea "}>
                    <i className={"integers"}>{"1.575"}</i>{" "}
                    <i className={"currency"}>{"TL"}</i>
                  </span>
                  {" olarak görülüyor."}
                </p>
                <p
                  style={{
                    margin: "0in",
                    fontFamily: "Calibri",
                    fontSize: "11pt",
                  }}
                >
                  {
                    "Önümüzdeki 6 ay içerisinde tahminen fiyatı en düşük İstanbul- Antalya uçak bileti Pegasus firmasının uçuşu için "
                  }
                  <span className={"currencyChangeArea "}>
                    <i className={"integers"}>{"1.454"}</i>{" "}
                    <i className={"currency"}>{"TL"}</i>
                  </span>
                  {
                    "'den atışa sunuluyor. Tahminen En pahalı uçak bileti ise Pegasus firmasının uçuşu için "
                  }
                  <span className={"currencyChangeArea "}>
                    <i className={"integers"}>{"3.724"}</i>{" "}
                    <i className={"currency"}>{"TL"}</i>
                  </span>
                  {"'den satılıyor."}
                </p>
                <p></p>
                <p
                  style={{
                    margin: "0in",
                    fontFamily: "Calibri",
                    fontSize: "11pt",
                  }}
                >
                  {"En uzun yolculuğun bilet fiyatı "}
                  <span className={"currencyChangeArea "}>
                    <i className={"integers"}>{"2.206"}</i>{" "}
                    <i className={"currency"}>{"TL"}</i>
                  </span>
                  {", en kısa yolculuğun bilet fiyatı ise "}
                  <span className={"currencyChangeArea "}>
                    <i className={"integers"}>{"1.454"}</i>{" "}
                    <i className={"currency"}>{"TL"}</i>
                  </span>
                  {"’dir."}
                </p>
                <table
                  style={{
                    color: "rgb(51, 51, 51)",
                    fontFamily: "Calibri, sans-serif",
                    fontSize: "11pt",
                    width: "1239.89px",
                    minWidth: "800px",
                  }}
                >
                  <thead>
                    <tr style={{ backgroundColor: "rgb(245, 245, 245)" }}>
                      <th
                        style={{
                          textAlign: "left",
                          borderBottom: "1px solid rgb(221, 221, 221)",
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                          fontWeight: "normal",
                        }}
                      >
                        {"Hava Yolu"}
                      </th>
                      <th
                        style={{
                          textAlign: "left",
                          borderBottom: "1px solid rgb(221, 221, 221)",
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                          fontWeight: "normal",
                        }}
                      >
                        {"Kalkış Yeri"}
                      </th>
                      <th
                        style={{
                          textAlign: "left",
                          borderBottom: "1px solid rgb(221, 221, 221)",
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                          fontWeight: "normal",
                        }}
                      >
                        {"Varış Yeri"}
                      </th>
                      <th
                        style={{
                          textAlign: "left",
                          borderBottom: "1px solid rgb(221, 221, 221)",
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                          fontWeight: "normal",
                        }}
                      >
                        {"Kalkış Saati"}
                      </th>
                      <th
                        style={{
                          textAlign: "left",
                          borderBottom: "1px solid rgb(221, 221, 221)",
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                          fontWeight: "normal",
                        }}
                      >
                        {"Varış Saati"}
                      </th>
                      <th
                        style={{
                          textAlign: "left",
                          borderBottom: "1px solid rgb(221, 221, 221)",
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                          fontWeight: "normal",
                        }}
                      >
                        {"Uçuş Süresi"}
                      </th>
                      <th
                        style={{
                          textAlign: "left",
                          borderBottom: "1px solid rgb(221, 221, 221)",
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                          fontWeight: "normal",
                        }}
                      >
                        {"Sınıf"}
                      </th>
                      <th
                        style={{
                          textAlign: "left",
                          borderBottom: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                          fontWeight: "normal",
                        }}
                      >
                        {"Fiyat"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr
                      style={{ borderBottom: "1px solid rgb(238, 238, 238)" }}
                    >
                      <td
                        style={{
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                        }}
                      >
                        {"Pegasus "}
                      </td>
                      <td
                        style={{
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                        }}
                      >
                        {"İstanbul"}
                      </td>
                      <td
                        style={{
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                        }}
                      >
                        {"Antalya"}
                      </td>
                      <td
                        style={{
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                        }}
                      >
                        {"23:20"}
                      </td>
                      <td
                        style={{
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                        }}
                      >
                        {"00:30"}
                      </td>
                      <td
                        style={{
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                        }}
                      >
                        {"23:20"}
                      </td>
                      <td
                        style={{
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                        }}
                      >
                        {"Ekonomi"}
                      </td>
                      <td style={{ padding: "8px" }}>
                        <span className={"currencyChangeArea "}>
                          <i className={"integers"}>{"1.454"}</i>{" "}
                          <i className={"currency"}>{"TL"}</i>
                        </span>
                      </td>
                    </tr>
                    <tr
                      style={{ borderBottom: "1px solid rgb(238, 238, 238)" }}
                    >
                      <td
                        style={{
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                        }}
                      >
                        {"Pegasus "}
                      </td>
                      <td
                        style={{
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                        }}
                      >
                        {"İstanbul"}
                      </td>
                      <td
                        style={{
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                        }}
                      >
                        {"Antalya"}
                      </td>
                      <td
                        style={{
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                        }}
                      >
                        {"05:55"}
                      </td>
                      <td
                        style={{
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                        }}
                      >
                        {"07:05"}
                      </td>
                      <td
                        style={{
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                        }}
                      >
                        {"05:55"}
                      </td>
                      <td
                        style={{
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                        }}
                      >
                        {"Ekonomi"}
                      </td>
                      <td style={{ padding: "8px" }}>
                        <span className={"currencyChangeArea "}>
                          <i className={"integers"}>{"1.454"}</i>{" "}
                          <i className={"currency"}>{"TL"}</i>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td
                        style={{
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                        }}
                      >
                        {"Pegasus "}
                      </td>
                      <td
                        style={{
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                        }}
                      >
                        {"İstanbul"}
                      </td>
                      <td
                        style={{
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                        }}
                      >
                        {"Antalya"}
                      </td>
                      <td
                        style={{
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                        }}
                      >
                        {"18:10"}
                      </td>
                      <td
                        style={{
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                        }}
                      >
                        {"19:20"}
                      </td>
                      <td
                        style={{
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                        }}
                      >
                        {"18:10"}
                      </td>
                      <td
                        style={{
                          borderRight: "1px solid rgb(221, 221, 221)",
                          padding: "8px",
                        }}
                      >
                        {"Ekonomi"}
                      </td>
                      <td style={{ padding: "8px" }}>
                        <span className={"currencyChangeArea "}>
                          <i className={"integers"}>{"1.454"}</i>{" "}
                          <i className={"currency"}>{"TL"}</i>
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <p></p>{" "}
              </div>{" "}
              <div {...faq(1)} className={"question"} data-cursor={"on"}>
                {" "}
                <p>
                  {" "}
                  <strong>
                    {" İstanbul-Antalya Arasında Direkt Uçuş Var mı?"}
                  </strong>{" "}
                </p>{" "}
                <span className={"plus-icon"}>{"+"}</span>{" "}
              </div>{" "}
              <div className={"answer"}>
                {" "}
                <p> </p>
                <p>
                  {
                    "Evet, İstanbul-Antalya arasında her gün birçok direkt uçuş yapılıyor. Bu güzergah üzerinde en fazla direkt uçuş yapan hava yolu şirketlerine baktığımızda AJet ve Pegasus firmaları karışımıza çıkıyor. En yakın tarihteki direkt uçuş "
                  }
                  <span className={"currencyChangeArea "}>
                    <i className={"integers"}>{"2.667"}</i>{" "}
                    <i className={"currency"}>{"TL"}</i>
                  </span>
                  {
                    " fiyatıyla Pegasus firmasına ait. Önümüzdeki hafta içerisinde en ucuz uçuş ise "
                  }
                  <span className={"currencyChangeArea "}>
                    <i className={"integers"}>{"1.454"}</i>{" "}
                    <i className={"currency"}>{"TL"}</i>
                  </span>
                  {" fiyatıyla Pegasus firmasına ait.  "}
                </p>
                <p></p>{" "}
              </div>{" "}
              <div {...faq(2)} className={"question"} data-cursor={"on"}>
                {" "}
                <p>
                  {" "}
                  <strong>
                    {
                      " İstanbul-Antalya Arasında Hangi Hava Yolu Firmaları Aktif?"
                    }
                  </strong>{" "}
                </p>{" "}
                <span className={"plus-icon"}>{"+"}</span>{" "}
              </div>{" "}
              <div className={"answer"}>
                {" "}
                <p> </p>
                <p>
                  {
                    "İstanbul-Antalya arasında en aktif sefer düzenleyen hava yolu firmalarının başında AJet, Pegasus ve Türk Hava Yolları bulunuyor. Son 6 ay içerisinde bu güzergahta AJet firması ortalama "
                  }
                  <span className={"currencyChangeArea "}>
                    <i className={"integers"}>{"1.630"}</i>{" "}
                    <i className={"currency"}>{"TL"}</i>
                  </span>
                  {
                    " bilet fiyatıyla ayda 155 uçuş düzenlerken, Pegasus firması ortalama "
                  }
                  <span className={"currencyChangeArea "}>
                    <i className={"integers"}>{"1.880"}</i>{" "}
                    <i className={"currency"}>{"TL"}</i>
                  </span>
                  {" bilet fiyatla ayda 22 uçuş gerçekleştirmiş."}
                </p>
                <p></p>{" "}
              </div>{" "}
              <div {...faq(3)} className={"question"} data-cursor={"on"}>
                {" "}
                <p>
                  {" "}
                  <strong>
                    {" İstanbul-Antalya Uçuşlarındaki En Ucuz Aylar Hangileri?"}
                  </strong>{" "}
                </p>{" "}
                <span className={"plus-icon"}>{"+"}</span>{" "}
              </div>{" "}
              <div className={"answer"}>
                {" "}
                <p> </p>
                <p>
                  {
                    "İstanbul-Antalya arasında yapılan en ucuz uçuşların olduğu aylar Aralık ve Ocak olup, bilet fiyatları 'den başlıyor. Bazı aylarda uçuşlara olan talep, fiyatları etkileyebiliyor."
                  }
                </p>
                <p></p>{" "}
              </div>{" "}
              <div {...faq(4)} className={"question"} data-cursor={"on"}>
                {" "}
                <p>
                  {" "}
                  <strong>
                    {" İstanbul-Antalya Uçuşlarındaki En Ucuz Mevsim Hangisi?"}
                  </strong>{" "}
                </p>{" "}
                <span className={"plus-icon"}>{"+"}</span>{" "}
              </div>{" "}
              <div className={"answer"}>
                {" "}
                <p> </p>
                <p>
                  {
                    "İstanbul-Antalya uçuşlarındaki en ucuz biletler kış mevsiminde bulunuyor."
                  }
                </p>
                <p></p>{" "}
              </div>{" "}
              <div {...faq(5)} className={"question"} data-cursor={"on"}>
                {" "}
                <p>
                  {" "}
                  <strong>
                    {
                      " En Ucuz Ekonomi Sınıfı İstanbul-Antalya Uçak Bileti Hangisi?"
                    }
                  </strong>{" "}
                </p>{" "}
                <span className={"plus-icon"}>{"+"}</span>{" "}
              </div>{" "}
              <div className={"answer"}>
                {" "}
                <p> </p>
                <p>
                  {
                    "Önümüzdeki bir hafta içinde Ucuzabilet’te yer alan İstanbul-Antalya uçak seferleri arasındaki ekonomi sınıfı en ucuz uçuş; Pegasus firmasının 22/12/2026 tarihinde, 23:20 saatinde yapılacak olan ve bileti "
                  }
                  <span className={"currencyChangeArea "}>
                    <i className={"integers"}>{"1.454"}</i>{" "}
                    <i className={"currency"}>{"TL"}</i>
                  </span>
                  {" ile satışa sunulan uçuşuna ait. "}
                </p>
                <p></p>{" "}
              </div>{" "}
              <div {...faq(6)} className={"question"} data-cursor={"on"}>
                {" "}
                <p>
                  {" "}
                  <strong>
                    {
                      " İstanbul-Antalya Arasında Yapılan En Hızlı Uçuş Hangisi?"
                    }
                  </strong>{" "}
                </p>{" "}
                <span className={"plus-icon"}>{"+"}</span>{" "}
              </div>{" "}
              <div className={"answer"}>
                {" "}
                <p> </p>
                <p>
                  {
                    "İstanbul-Antalya arasında bugün yapılan en hızlı uçuş; Ekonomi sınıfında, bileti "
                  }
                  <span className={"currencyChangeArea "}>
                    <i className={"integers"}>{"1.454"}</i>{" "}
                    <i className={"currency"}>{"TL"}</i>
                  </span>
                  {
                    "’den satışa sunulan, 22/12/2026 tarihinde, 23:20 saatinde gerçekleşecek olan Pegasus firmasına ait uçuş seferi olup, toplam uçuş süresi 70 dakika olarak görülüyor."
                  }
                </p>
                <p></p>{" "}
              </div>{" "}
              <div {...faq(7)} className={"question"} data-cursor={"on"}>
                {" "}
                <p>
                  {" "}
                  <strong>
                    {" İstanbul'dan Antalya'ye En Uzun Uçuş Hangisi?"}
                  </strong>{" "}
                </p>{" "}
                <span className={"plus-icon"}>{"+"}</span>{" "}
              </div>{" "}
              <div className={"answer"}>
                {" "}
                <p> </p>
                <p>
                  {
                    "İstanbul - Antalya arasında bugün yapılan en uzun uçuş; Ekonomi sınıfında bileti "
                  }
                  <span className={"currencyChangeArea "}>
                    <i className={"integers"}>{"2.206"}</i>{" "}
                    <i className={"currency"}>{"TL"}</i>
                  </span>
                  {
                    "’den satışa sunulan, 15/03/2027 tarihinde, 02:05 saatinde gerçekleşecek olan Türk Hava Yolları firmasına ait uçuş seferi olup, toplam uçuş süresi 90 dakika olarak görülüyor. "
                  }
                </p>
                <p>
                  {"İkinci en uzun uçuş "}
                  <span className={"currencyChangeArea "}>
                    <i className={"integers"}>{"1.456"}</i>{" "}
                    <i className={"currency"}>{"TL"}</i>
                  </span>
                  {
                    " fiyatıyla AJet hava yoluna ait olup Ekonomi sınıfında ve yolculuk süresi 85 dakika olarak görünüyor. Üçüncü en uzun uçuş ise "
                  }
                  <span className={"currencyChangeArea "}>
                    <i className={"integers"}>{"1.456"}</i>{" "}
                    <i className={"currency"}>{"TL"}</i>
                  </span>
                  {
                    " fiyatla AJet firmasının Ekonomi sınıfında ve yolculuk süresi 85 dakika olan seferinde yer alıyor."
                  }
                </p>
                <p></p>{" "}
              </div>{" "}
              <div {...faq(8)} className={"question"} data-cursor={"on"}>
                {" "}
                <p>
                  {" "}
                  <strong>
                    {
                      " En Ucuz Antalya Uçak Bileti Hangi Şehirlerde Yer Alıyor?"
                    }
                  </strong>{" "}
                </p>{" "}
                <span className={"plus-icon"}>{"+"}</span>{" "}
              </div>{" "}
              <div className={"answer"}>
                {" "}
                <p> </p>
                <p>
                  {
                    "Şu anda Antalya varışlı en ucuz uçak bileti Lefkoşa şehrinden yapılacak uçuşlarda yer alıyor. Bu şehirden İstanbul varışlı yapılacak olan en düşük fiyatlı uçuş "
                  }
                  <span className={"currencyChangeArea "}>
                    <i className={"integers"}>{"1.446"}</i>{" "}
                    <i className={"currency"}>{"TL"}</i>
                  </span>
                  {" olup, Sunexpress hava yolu tarafından düzenleniyor."}
                </p>
                <p></p>{" "}
              </div>{" "}
              <div {...faq(9)} className={"question"} data-cursor={"on"}>
                {" "}
                <p>
                  {" "}
                  <strong>
                    {" İstanbul-Antalya Uçuşlardaki Hizmetler Nelerdir?"}
                  </strong>{" "}
                </p>{" "}
                <span className={"plus-icon"}>{"+"}</span>{" "}
              </div>{" "}
              <div className={"answer"}>
                {" "}
                <p> </p>
                <p>
                  {
                    "İstanbul-Antalya uçuşlarında sunulan hizmetler, hava yolu şirketine göre değişiklik gösterebilir. Genel olarak bagaj hakkı, yemek ve içecek servisi, eğlence sistemi ve konfor seçenekleri ek ücretlerle sunuluyor. Uçuş sınıfı ve bagaj hakkı gibi bazı özelliklere göre bilet fiyatları da değişebiliyor. Aşağıdaki tabloda hava yolu firmalarının sunduğu hizmetlere göre bilet fiyatlarını görebilirsiniz."
                  }
                </p>
                <table
                  style={{ width: "1035px" }}
                  className={"table table-bordered"}
                >
                  <tbody>
                    <tr>
                      <td>{"Hava yolu"}</td>
                      <td>{"Fiyat"}</td>
                      <td>{"Bagaj"}</td>
                    </tr>
                    <tr>
                      <td>{"Pegasus "}</td>
                      <td>
                        <span className={"currencyChangeArea "}>
                          <i className={"integers"}>{"1.454"}</i>{" "}
                          <i className={"currency"}>{"TL"}</i>
                        </span>
                      </td>
                      <td>{"15 kg"}</td>
                    </tr>
                    <tr>
                      <td>{"AJet"}</td>
                      <td>
                        <span className={"currencyChangeArea "}>
                          <i className={"integers"}>{"1.456"}</i>{" "}
                          <i className={"currency"}>{"TL"}</i>
                        </span>
                      </td>
                      <td>{"15 kg"}</td>
                    </tr>
                    <tr>
                      <td>{"Türk Hava Yolları"}</td>
                      <td>
                        <span className={"currencyChangeArea "}>
                          <i className={"integers"}>{"2.206"}</i>{" "}
                          <i className={"currency"}>{"TL"}</i>
                        </span>
                      </td>
                      <td>{"15 kg"}</td>
                    </tr>
                  </tbody>
                </table>
                <p></p>{" "}
              </div>{" "}
              <div {...faq(10)} className={"question"} data-cursor={"on"}>
                {" "}
                <p>
                  {" "}
                  <strong>
                    {" İstanbul-Antalya Arasında En Ucuz Direkt Uçuş Hangisi?"}
                  </strong>{" "}
                </p>{" "}
                <span className={"plus-icon"}>{"+"}</span>{" "}
              </div>{" "}
              <div className={"answer"}>
                {" "}
                <p> </p>
                <p>
                  {
                    "Önümüzdeki bir hafta içinde Ucuzabilet’te yer alan İstanbul-Antalya uçak seferleri arasındaki en ucuz direkt uçuş; Pegasus   firmasının 22/12/2026 tarihinde, 23:20 saatinde yapılacak olan ve bileti "
                  }
                  <span className={"currencyChangeArea "}>
                    <i className={"integers"}>{"1.454"}</i>{" "}
                    <i className={"currency"}>{"TL"}</i>
                  </span>
                  {
                    " ile satışa sunulan uçuşuna ait. Ekonomi sınıfında satılan biletin 15 kg bagaj hakkı bulunuyor."
                  }
                </p>
                <p></p>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </article>
    </div>
  );
}
export function Footer() {
  return (
    <footer className={"footer bg-gray bg-blue-footer "}>
      {" "}
      <div className={"container"}>
        {" "}
        <div className={"footer-seo row"}>
          {" "}
          <div className={"col-lg-4"}>
            {" "}
            <ul className={"footer-list-wrapper"}>
              <li>
                <a
                  href={"https://www.ucuzabilet.com/yurt-ici-populer-sehirler"}
                >
                  {"Yurt İçi Popüler Şehirler"}
                </a>
              </li>
              <li>
                <a
                  href={"https://www.ucuzabilet.com/yurt-disi-populer-sehirler"}
                >
                  {"Yurt Dışı Popüler Şehirler"}
                </a>
              </li>
              <li>
                <a
                  href={
                    "https://www.ucuzabilet.com/yurt-ici-populer-destinasyonlar"
                  }
                >
                  {"Yurt içi Popüler Destinasyonlar"}
                </a>
              </li>
              <li>
                <a
                  href={
                    "https://www.ucuzabilet.com/yurt-disi-populer-destinasyonlar"
                  }
                >
                  {"Yurt dışı Popüler Destinasyonlar"}
                </a>
              </li>
              <li>
                <a href={"https://www.ucuzabilet.com/populer-ulkeler"}>
                  {"Popüler Ülkeler"}
                </a>
              </li>
              <li>
                <a href={"https://www.ucuzabilet.com/populer-havayollari"}>
                  {"Popüler Havayolları"}
                </a>
              </li>
              <li>
                <a href={"https://www.ucuzabilet.com/populer-havalimanlari"}>
                  {"Popüler Havalimanları"}
                </a>
              </li>
              <li>
                <a href={"https://www.ucuzabilet.com/blog"}>
                  {"Ucuzabilet Blog"}
                </a>
              </li>
              <li>
                <a href={"https://www.ucuzabilet.com/resmi-tatil-gunleri"}>
                  {" 2027 Resmi Tatiller"}
                </a>
              </li>
            </ul>{" "}
          </div>{" "}
          <div className={"col-lg-5"}>
            {" "}
            <ul className={"footer-list-wrapper"}>
              <li>
                <a href={"https://isimicin.ucuzabilet.com/"} target={"_blank"}>
                  {"İşim İçin"}
                </a>
              </li>
              <li>
                <a
                  href={"https://www.ucuzabilet.com/ucak-bileti-mobil-uygulama"}
                  rel={"nofollow"}
                >
                  {" Mobil Uygulama"}
                </a>
              </li>
              <li>
                <a
                  href={
                    "https://www.ucuzabilet.com/kullanim-ve-gizlilik-sozlesmesi"
                  }
                  rel={"nofollow"}
                >
                  {"Kullanım ve Gizlilik Sözleşmesi"}
                </a>
              </li>
              <li>
                <a
                  href={
                    "https://www.ucuzabilet.com/ucuz-ucak-bileti-nasil-alinir"
                  }
                >
                  {"İşlem Rehberi"}
                </a>
              </li>
              <li>
                <a
                  href={"https://www.ucuzabilet.com/bilgi-toplumu-hizmetleri"}
                  rel={"nofollow"}
                >
                  {"Bilgi Toplumu Hizmetleri"}
                </a>
              </li>
              <li>
                <a
                  href={"https://www.ucuzabilet.com/bilgi-guvenligi-politikasi"}
                  rel={"nofollow"}
                >
                  {"Bilgi Güvenliği Politikası"}
                </a>
              </li>
              <li>
                <a
                  href={
                    "https://www.ucuzabilet.com/kisisel-verilerin-korunmasi-ve-gizlilik-politikasi"
                  }
                  rel={"nofollow"}
                >
                  {
                    "Kişisel Verilerin Korunması, Gizlilik Politikası ve Çerez (Cookie) Kullanımı İlkeleri"
                  }
                </a>
              </li>
              <li>
                <a
                  href={"https://www.ucuzabilet.com/kvkk-duyurular"}
                  rel={"nofollow"}
                >
                  {"Kişisel Verileri Koruma Kurumu Duyuruları"}
                </a>
              </li>
              <li>
                <a
                  href={"https://www.ucuzabilet.com/cerez-politikasi"}
                  rel={"nofollow"}
                >
                  {"Çerez (Cookie) Kullanımı İlkeleri"}
                </a>
              </li>
            </ul>{" "}
          </div>{" "}
          <div className={"col-lg-3"}>
            {" "}
            <ul className={"footer-list-wrapper"}>
              <li>
                <a href={"https://www.ucuzabilet.com/"}>{"Uçak Bileti"}</a>
              </li>
              <li>
                <a href={"https://www.ucuzabilet.com/otel"}>{"Otel"}</a>
              </li>
              <li>
                <a href={"https://www.ucuzabilet.com/arac-kiralama"}>
                  {"Araç Kiralama"}
                </a>
              </li>
              <li>
                <a href={"https://www.ucuzabilet.com/transfer"}>{"Transfer"}</a>
              </li>
              <li>
                <a href={"https://www.ucuzabilet.com/otobus-bileti"}>
                  {"Otobüs Bileti"}
                </a>
              </li>
              <li>
                <a href={"https://www.ucuzabilet.com/nereye-gitmeli"}>
                  {"Nereye Gitmeli"}
                </a>
              </li>
              <li>
                <a href={"https://www.ucuzabilet.com/hakkimizda"}>
                  {"Hakkımızda"}
                </a>
              </li>
              <li>
                <a href={"https://www.ucuzabilet.com/iletisim"}>{"İletişim"}</a>
              </li>
              <li>
                <a href={"https://www.ucuzabilet.com/yardim"}>{"Yardım"}</a>
              </li>
              <li>
                <a href={"https://www.ucuzabilet.com/duyurular"}>
                  {"Duyurular"}
                </a>
              </li>
              <li>
                <a href={"https://www.ucuzabilet.com/kampanyalar"}>
                  {"Kampanyalar"}
                </a>
              </li>
            </ul>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <div className={"container"}>
        {" "}
        <div
          className={
            "row footer-image-row justify-content-md-center align-center"
          }
        >
          {" "}
          <div className={"col-lg-5 col-sm-12 col-12 mt-3 p-0 footerLogoArea"}>
            {" "}
            <img
              loading={"lazy"}
              width={"78"}
              height={"25"}
              src={"./media/66-visa-logo.webp"}
              alt={"visa"}
              className={"mr-2 footer-card-logo"}
            />{" "}
            <img
              loading={"lazy"}
              width={"33"}
              height={"25"}
              src={"./media/67-mastercard-logo.webp"}
              alt={"master"}
              className={"mr-2 footer-card-logo"}
            />{" "}
            <img
              loading={"lazy"}
              width={"66"}
              height={"25"}
              src={"./media/70-globalsign-logo.webp"}
              alt={"globalsign"}
              className={"mr-2 footer-card-logo"}
            />{" "}
            <img
              loading={"lazy"}
              width={"58"}
              height={"25"}
              src={"./media/69-guvenli-alisveris-logo.webp"}
              alt={"guvenli alisveris"}
              className={"mr-2 footer-card-logo"}
            />{" "}
            <img
              loading={"lazy"}
              width={"56"}
              height={"25"}
              src={"./media/68-troy-logo.webp"}
              alt={"troy"}
              className={"footer-card-logo"}
            />{" "}
          </div>{" "}
          <div className={"col-lg-6 col-sm-12 col-12 mt-3 "}>
            {" "}
            <div className={"d-flex justify-content-center"}>
              {" "}
              <a
                className={"mobile-dimension"}
                href={
                  "https://itunes.apple.com/tr/app/ucuzabilet-ucak-bileti-fiyatlar/id942464034?mt=8"
                }
                rel={"nofollow noopener"}
                target={"_blank"}
              >
                {" "}
                <img
                  alt={"mobile"}
                  width={"120"}
                  height={"35"}
                  loading={"lazy"}
                  src={"./media/63-appstore-footer.svg"}
                />{" "}
              </a>{" "}
              <a
                className={"ml-2 mobile-dimension"}
                href={
                  "https://play.google.com/store/apps/details?id=com.ucuzabilet"
                }
                rel={"nofollow noopener"}
                target={"_blank"}
              >
                {" "}
                <img
                  alt={"mobile"}
                  width={"120"}
                  height={"35"}
                  loading={"lazy"}
                  src={"./media/64-googleplay-footer.svg"}
                />{" "}
              </a>{" "}
              <a
                className={"ml-2 mobile-dimension"}
                href={"https://appgallery.huawei.com/app/C102353775"}
                rel={"nofollow noopener"}
                target={"_blank"}
              >
                {" "}
                <img
                  alt={"mobile"}
                  width={"120"}
                  height={"35"}
                  loading={"lazy"}
                  src={"./media/65-appgallery-footer.svg"}
                />{" "}
              </a>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <div className={"copyright bg-dark-gray bg-blue-footer"}>
        {" "}
        <div className={"container"}>
          {" "}
          <div className={"row"}>
            {" "}
            <div className={"col-lg-12"}>
              {" "}
              <div className={"row"}>
                {" "}
                <div style={{ alignSelf: "center" }} className={"col-lg-10"}>
                  {" "}
                  <div className={"footer-iata"}>
                    {" "}
                    <i className={"csprite bg-iata"}></i>{" "}
                    <span>
                      {
                        "Ucuzabilet.com üzerinden satın alınan uçak biletleri ile ilgili işlemler, 8822532 IATA kodlu ETS Ersoy Turistik Servisleri Anonim Şirketi tarafından yapılmaktadır."
                      }
                    </span>{" "}
                  </div>{" "}
                  <div className={"footer-tursab"}>
                    {" "}
                    <i className={"csprite bg-tursab"}></i>{" "}
                    <span>
                      {
                        "Ucuzabilet.com üzerinde yapılan işlemleri gerçekleştiren Ets Ersoy Turistik Servisleri Anonim Şirketi,2242 belge nolu TURSAB’a kayıtlı A Grubu Seyahat Acentesidir."
                      }
                    </span>{" "}
                  </div>{" "}
                </div>{" "}
                <div className={"col-lg-2 mt-3"}>
                  {" "}
                  <a
                    href={
                      "https://etbis.ticaret.gov.tr/tr/SiteSorgulamaSonuc?siteId=44848c92-e2d4-47cb-9ca4-83ba8c6be191"
                    }
                    target={"_blank"}
                  >
                    <img
                      alt={"etbis"}
                      width={"122"}
                      height={"54"}
                      loading={"lazy"}
                      src={"./media/71-etbis-logo.webp"}
                    />
                  </a>{" "}
                </div>{" "}
              </div>{" "}
              <div className={"bottom-footer-exp"}>
                {" "}
                <p>
                  {
                    "Bu web sitesi, bilgisayarınıza bilgi depolamak amacıyla tanımlama bilgilerini kullanır. Bu bilgilerin bir kısmı sitenin çalışmasında esas rolü üstlenirken bir kısmı ise kullanıcı deneyimlerinin iyileştirilmesine yardımcı olur. Sitemizi kullanarak bu tanımlama bilgilerinin yerleştirilmesine izin vermiş olursunuz. Kişisel Verilerin Korunması, Gizlilik Politikası ve Çerez (Cookie) Kullanımı İlkeleri hakkında detaylı bilgi için "
                  }
                  <a
                    href={
                      "https://www.ucuzabilet.com/kisisel-verilerin-korunmasi-ve-gizlilik-politikasi"
                    }
                    target={"_blank"}
                  >
                    {"tıklayınız"}
                  </a>
                  {"."}
                </p>
                <p>
                  {
                    "Kampanyalar ile ilgili bilgilendirme almak istemiyorsanız; farklı mecralar için şu yöntemleri izleyebilirsiniz. Ucuzabilet’ten SMS almak istemiyorsanız RET UCUZABILET yazıp 5650'ye mesaj gönderebilirsiniz. Ucuzabilet’ten ticari elektronik posta almak istemiyorsanız "
                  }
                  <a href={"mailto:bilet@ucuzabilet.com"}>
                    {"bilet@ucuzabilet.com"}
                  </a>
                  {
                    "’a mail yoluyla talebinizi iletebilir veya size ulaşan mailde alt bölümde bulunan tıklanabilir alandan verdiğiniz izni iptal edebilir ya da "
                  }
                  <a href={"tel:4448787"}>{"444 87 87"}</a>
                  {" veya "}
                  <a href={"tel:08507378737"}>{"0 850 737 8 737"}</a>
                  {
                    "'yi arayabilirsiniz. Bilgisayarınız, cep telefonunuz ya da tabletiniz aracılığıyla web sitesi üzerinden push bildirimlerini almamak için internet tarayıcınızın ayarlar bölümünden bildirim izinlerinin kaldırılmasını sağlayabilirsiniz. Ucuzabilet mobil aplikasyonundan bildirim almamak için ise cihazınızdaki ayarlar bölümünden, uygulamanın bildirim ayarlarını değiştirerek bildirim alımına engel olabilirsiniz."
                  }
                </p>
              </div>
              {" © 2026  ETS Ersoy Turistik Servisleri A.Ş."}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </footer>
  );
}
export function Locale({ currency, country, language }) {
  return (
    <div
      className={"modal fade"}
      id={"modalLanguageCurrency"}
      tabIndex={"-1"}
      role={"dialog"}
      aria-labelledby={"modalLanguageCurrencyLabel"}
      aria-hidden={"true"}
    >
      {" "}
      <div
        style={{ marginTop: "3%", textAlign: "-webkit-center" }}
        className={"modal-dialog"}
        role={"document"}
      >
        {" "}
        <div style={{ width: "75%" }} className={"modal-content"}>
          {" "}
          <div className={"modal-header"}>
            {" "}
            <div className={"modal-title"} id={"modalLanguageCurrencyLabel"}>
              {"Bölgesel Ayarlar"}
            </div>{" "}
            <button
              type={"button"}
              className={"close"}
              data-dismiss={"modal"}
              aria-label={"Close"}
            >
              {" "}
              <span aria-hidden={"true"}>{"×"}</span>{" "}
            </button>{" "}
          </div>{" "}
          <div className={"modal-body"}>
            {" "}
            <div
              id={"site-customizer-content"}
              aria-labelledby={"languageCurrencyMenu"}
            >
              {" "}
              <div className={"siteCountryContentList"}>
                {" "}
                <span>
                  <img
                    style={{ marginTop: "-2px" }}
                    height={"14"}
                    width={"14"}
                    alt={"Ülke/Bölge"}
                    loading={"lazy"}
                    src={"./media/87-country.svg"}
                  />
                  {" Ülke/Bölge"}
                </span>{" "}
                <select
                  defaultValue={country}
                  id={"siteCountrySelect"}
                  name={"siteCountrySelect"}
                  autoComplete={"off"}
                  className={"form-control selectPicker"}
                >
                  <option value={"GLB"}>{"Global Site"}</option>
                  <option value={"AE"}>{"الإمارات العربية المتحدة"}</option>
                  <option value={"AT"}>{"Österreich"}</option>
                  <option value={"AU"}>{"Australia"}</option>
                  <option value={"AZ"}>{"Azərbaycan"}</option>
                  <option value={"BE"}>{"Koninkrijk België"}</option>
                  <option value={"BH"}>{"البحرين "}</option>
                  <option value={"BR"}>{"Brasil"}</option>
                  <option value={"BY"}>{"Беларусь"}</option>
                  <option value={"CA"}>{"Canada"}</option>
                  <option value={"CH"}>{"Schweiz"}</option>
                  <option value={"CN"}>{"中国人"}</option>
                  <option value={"CO"}>{"Colombia"}</option>
                  <option value={"CZ"}>{"Česká republika"}</option>
                  <option value={"DE"}>{"Deutschland"}</option>
                  <option value={"EG"}>{"جمهورية مصر العربية"}</option>
                  <option value={"ES"}>{"España"}</option>
                  <option value={"FR"}>{"France"}</option>
                  <option value={"GB"}>{"United Kingdom"}</option>
                  <option value={"GE"}>{"საქართველოს"}</option>
                  <option value={"GR"}>{"Ελλάδα"}</option>
                  <option value={"ID"}>{"Republik Indonesia"}</option>
                  <option value={"IE"}>{"Éire"}</option>
                  <option value={"IL"}>{"יִשְׂרָאֵל"}</option>
                  <option value={"IN"}>{"भारत गणराज्य"}</option>
                  <option value={"IQ"}>{"العراق"}</option>
                  <option value={"IT"}>{"Italia"}</option>
                  <option value={"JO"}>{"الأردن"}</option>
                  <option value={"KG"}>{"Кыргызстан"}</option>
                  <option value={"KR"}>{"대한민국"}</option>
                  <option value={"KW"}>{"دولة الكويت"}</option>
                  <option value={"KZ"}>{"Қазақстан"}</option>
                  <option value={"LT"}>{"Lietuvos Respublika"}</option>
                  <option value={"LV"}>{"Latvijas Republika"}</option>
                  <option value={"MD"}>{"Moldova"}</option>
                  <option value={"MX"}>{"México"}</option>
                  <option value={"MY"}>{"Malaysia"}</option>
                  <option value={"NL"}>{"Nederland"}</option>
                  <option value={"NZ"}>{"New Zealand"}</option>
                  <option value={"OM"}>{"عُمَان"}</option>
                  <option value={"PH"}>{"Pilipinas"}</option>
                  <option value={"PK"}>{"اسلامی جمہوریہ پاكستان"}</option>
                  <option value={"PL"}>{"Polska"}</option>
                  <option value={"QA"}>{"دولة قطر"}</option>
                  <option value={"RO"}>{"România"}</option>
                  <option value={"RS"}>{"Република Србија"}</option>
                  <option value={"RU"}>{"Россия"}</option>
                  <option value={"SA"}>{"المملكة العربية السعودية"}</option>
                  <option value={"SE"}>{"Sverige"}</option>
                  <option value={"TH"}>{"ประเทศไทย"}</option>
                  <option value={"TJ"}>{"Тоҷикистон"}</option>
                  <option value={"TR"}>{"Türkiye"}</option>
                  <option value={"UA"}>{"Україна"}</option>
                  <option value={"US"}>{"USA"}</option>
                  <option value={"UZ"}>{"Oʻzbekiston"}</option>
                </select>{" "}
              </div>{" "}
              <div className={"siteLanguageContentList"}>
                {" "}
                <span>
                  <img
                    style={{ marginTop: "-2px" }}
                    height={"14"}
                    width={"14"}
                    alt={"Dil"}
                    loading={"lazy"}
                    src={"./media/86-dil.svg"}
                  />
                  {" Dil"}
                </span>{" "}
                <select
                  defaultValue={language}
                  id={"siteLanguageSelect"}
                  name={"siteLanguageSelect"}
                  autoComplete={"off"}
                  className={"form-control selectPicker"}
                >
                  <option value={"en"}>{" English"}</option>
                  <option value={"de"}>{" Deutsch"}</option>
                  <option value={"tr"}>{" Türkçe"}</option>
                  <option value={"ru"}>{" Русский"}</option>
                  <option value={"az"}>{" Azərbaycan dili"}</option>
                  <option value={"fr"}>{" Français"}</option>
                  <option value={"ar"}>{" عربي"}</option>
                  <option value={"es"}>{" Español"}</option>
                </select>{" "}
              </div>{" "}
              <div className={"siteCurrencyContentList"}>
                {" "}
                <span>
                  <img
                    style={{ marginTop: "-2px" }}
                    height={"15"}
                    width={"15"}
                    alt={"Dil"}
                    loading={"lazy"}
                    src={"./media/88-currency.svg"}
                  />
                  {" Para Birimi"}
                </span>{" "}
                <select
                  defaultValue={currency === "TL" ? "TRY" : currency}
                  id={"siteCurrencySelect"}
                  name={"siteCurrencySelect"}
                  autoComplete={"off"}
                  className={"form-control selectPicker"}
                >
                  <option value={"TRY"}>{"TL"}</option>
                  <option value={"USD"}>{"USD"}</option>
                  <option value={"EUR"}>{"EUR"}</option>
                  <option value={"GBP"}>{"GBP"}</option>
                  <option value={"RUB"}>{"RUB"}</option>
                  <option value={"AED"}>{"AED"}</option>
                  <option value={"INR"}>{"INR"}</option>
                  <option value={"AZN"}>{"AZN"}</option>
                  <option value={"SAR"}>{"SAR"}</option>
                  <option value={"QAR"}>{"QAR"}</option>
                  <option value={"TJS"}>{"TJS"}</option>
                  <option value={"GEL"}>{"GEL"}</option>
                  <option value={"EGP"}>{"EGP"}</option>
                  <option value={"KWD"}>{"KWD"}</option>
                  <option value={"BYN"}>{"BYN"}</option>
                  <option value={"CAD"}>{"CAD"}</option>
                  <option value={"KGS"}>{"KGS"}</option>
                  <option value={"KZT"}>{"KZT"}</option>
                  <option value={"UAH"}>{"UAH"}</option>
                  <option value={"UZS"}>{"UZS"}</option>
                  <option value={"OMR"}>{"OMR"}</option>
                  <option value={"JOD"}>{"JOD"}</option>
                  <option value={"THB"}>{"THB"}</option>
                  <option value={"AUD"}>{"AUD"}</option>
                  <option value={"MYR"}>{"MYR"}</option>
                  <option value={"CZK"}>{"CZK"}</option>
                  <option value={"RSD"}>{"RSD"}</option>
                  <option value={"CHF"}>{"CHF"}</option>
                  <option value={"IDR"}>{"IDR"}</option>
                  <option value={"NZD"}>{"NZD"}</option>
                  <option value={"PKR"}>{"PKR"}</option>
                  <option value={"PLN"}>{"PLN"}</option>
                </select>{" "}
              </div>{" "}
              <div className={"customizer-confirm-wrapper"}>
                {" "}
                <button
                  type={"button"}
                  id={"btnLanguageCurrencyConfirm"}
                  className={"btn btn-primary uc-special-button w-100"}
                >
                  {"Kaydet"}
                </button>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
}
export function Signin() {
  return (
    <div
      className={"modal"}
      id={"modalSignin"}
      tabIndex={"-1"}
      role={"dialog"}
      aria-labelledby={"modalSigninLabel"}
      aria-hidden={"true"}
    >
      {" "}
      <div className={"modal-dialog"} role={"document"}>
        {" "}
        <div className={"modal-content"}>
          {" "}
          <div className={"modal-header"}>
            {" "}
            <div className={"modal-title"} id={"modalSigninLabel"}>
              {"Giriş Yap"}
            </div>{" "}
            <button
              type={"button"}
              className={"close"}
              data-dismiss={"modal"}
              aria-label={"Close"}
            >
              {" "}
              <span aria-hidden={"true"}>{"×"}</span>{" "}
            </button>{" "}
          </div>{" "}
          <div style={{ overflow: "visible" }} className={"modal-body"}>
            {" "}
            <div className={"row"}>
              {" "}
              <div className={"col-md-12"}>
                {" "}
                <form id={"form-signin"} noValidate={true}>
                  {" "}
                  <div className={"mat-group"}>
                    {" "}
                    <label htmlFor={"tb-email"} className={"mat-control-label"}>
                      {"E-posta"}
                    </label>{" "}
                    <input
                      type={"text"}
                      id={"tb-email"}
                      className={
                        "mat-control ets-MUST ets-EMAIL ets-LCASE ui-autocomplete-input"
                      }
                      autoComplete={"off"}
                      readOnly={true}
                    />{" "}
                  </div>{" "}
                  <div className={"mat-group"}>
                    {" "}
                    <label
                      htmlFor={"tb-password"}
                      className={"mat-control-label"}
                    >
                      {"Şifre"}
                    </label>{" "}
                    <input
                      type={"password"}
                      className={"mat-control ets-MUST"}
                      id={"tb-password"}
                      autoComplete={"off"}
                      readOnly={true}
                    />{" "}
                  </div>{" "}
                  <div className={"col-md-12 p-0 remindPassword"}>
                    {" "}
                    <div
                      className={
                        "btn-modal-remindPassword mat-group-bottom float-right text-right"
                      }
                    >
                      {" Şifremi Unuttum!"}
                    </div>{" "}
                  </div>{" "}
                  <div id={"google_recaptcha"} className={"sign-captcha"}></div>{" "}
                  <div
                    id={"loginAlert"}
                    className={"alert alert-danger d-none"}
                    role={"alert"}
                  >
                    {" "}
                    <span className={"alert-message"}></span>{" "}
                  </div>{" "}
                  <button
                    type={"button"}
                    className={
                      "btn btn-lg btn-primary btn-block uc-special-button"
                    }
                    id={"btn-signin"}
                  >
                    {"Giriş Yap"}
                  </button>{" "}
                </form>{" "}
                <form id={"form-facebookSignin"} noValidate={true}>
                  {" "}
                  <div className={"mb-3"}>
                    {" "}
                    <div className={"middle-divider"}>
                      {" "}
                      <div className={"divider-line"}></div>{" "}
                      <span>{"veya"}</span>{" "}
                    </div>{" "}
                    <div className={"social-buttons-wrapper"}>
                      {" "}
                      <div className={"social-buttons"}>
                        {" "}
                        <button
                          type={"button"}
                          className={"btn-facebook-signin"}
                        >
                          {" "}
                          <i
                            className={
                              "csprite bg-bg_fb_beyaz d-inline-block mr-2"
                            }
                            aria-hidden={"true"}
                          ></i>
                          {"Facebook ile Giriş Yap"}
                        </button>{" "}
                        <div className={"w-100 google-button-wrapper"}>
                          {" "}
                          <div id={"g_id_onload"}> </div>{" "}
                          <div
                            className={"g_id_signin"}
                            data-type={"standard"}
                            id={"googleSignInButton"}
                          >
                            Google ile devam edin
                          </div>{" "}
                        </div>{" "}
                      </div>{" "}
                    </div>{" "}
                  </div>{" "}
                  <div className={"custom-control custom-checkbox"}>
                    {" "}
                    <input
                      type={"checkbox"}
                      id={"acceptAgreementFacebook"}
                      className={"custom-control-input ets-MUST"}
                      name={"acceptAgreement"}
                    />{" "}
                    <label
                      className={"custom-control-label"}
                      htmlFor={"acceptAgreementFacebook"}
                    >
                      {" "}
                      <a href={"#"} className={"btn-membership-agreement"}>
                        {"Üyelik Sözleşmesi "}
                      </a>
                      {" ve "}
                      <a
                        href={"#"}
                        className={"btn-usage-confidentiality-agreement"}
                      >
                        {" Kullanım ve Gizlilik Sözleşmesini"}
                      </a>
                      {" okudum, kabul ediyorum."}
                    </label>{" "}
                  </div>{" "}
                  <div
                    className={"fbLoginAlert alert alert-danger d-none"}
                    role={"alert"}
                  >
                    {" "}
                    <span className={"alert-message"}></span>{" "}
                  </div>{" "}
                </form>{" "}
                <div>
                  {" "}
                  <p className={"my-3 text-center"}>
                    {" Henüz üye değilseniz. Hemen "}
                    <a href={"#"} className={"btn-modal-signup"}>
                      {" üye olun "}
                    </a>
                    {"."}
                  </p>{" "}
                </div>{" "}
              </div>{" "}
              <div className={"col-md-12 kvk-agreement-wrapper"}>
                {" "}
                <a href={"#"} className={"btn-kvk-aggrement"}>
                  {"Kişisel Verilerin Korunması ve Gizlilik Politikası"}
                </a>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
}
export function Loading() {
  return (
    <div
      className={"modal searchLoading"}
      id={"modalLoadingFlight"}
      tabIndex={"-1"}
      role={"dialog"}
      aria-labelledby={"modalLoadingFlight"}
      aria-hidden={"true"}
    >
      {" "}
      <div className={"modal-dialog"} role={"document"}>
        {" "}
        <div className={"modal-content"}>
          {" "}
          <div className={"modal-body"}>
            {" "}
            <div className={"flightModalWaitText"}>
              {"Sizin için ucuz uçuşları arıyoruz. Lütfen bekleyiniz."}
            </div>{" "}
            <div className={"progress-flight"}>
              {" "}
              <div className={"lines"}>
                {" "}
                <span className={"upper"}></span>{" "}
              </div>{" "}
            </div>{" "}
            <div style={{ display: "none" }} className={"searchLoadingLeg"}>
              {" "}
              <div>
                <fromcity></fromcity>
                {" ("}
                <fromiata></fromiata>
                {") "}
                <i className={"csprite bg-tekyon"}></i>
                <tocity></tocity>
                {" ("}
                <toiata></toiata>
                {")"}
              </div>{" "}
              <p>
                <datetext></datetext>
                {" | "}
                <paxtypecounttext></paxtypecounttext>
              </p>{" "}
            </div>{" "}
            <div style={{ display: "none" }} className={"searchLoadingLeg"}>
              {" "}
              <div>
                <fromcity></fromcity>
                {" ("}
                <fromiata></fromiata>
                {") "}
                <i className={"csprite bg-tekyon"}></i>
                <tocity></tocity>
                {" ("}
                <toiata></toiata>
                {")"}
              </div>{" "}
              <p>
                <datetext></datetext>
                {" | "}
                <paxtypecounttext></paxtypecounttext>
              </p>{" "}
            </div>{" "}
            <div style={{ display: "none" }} className={"searchLoadingLeg"}>
              {" "}
              <div>
                <fromcity></fromcity>
                {" ("}
                <fromiata></fromiata>
                {") "}
                <i className={"csprite bg-tekyon"}></i>
                <tocity></tocity>
                {" ("}
                <toiata></toiata>
                {")"}
              </div>{" "}
              <p>
                <datetext></datetext>
                {" | "}
                <paxtypecounttext></paxtypecounttext>
              </p>{" "}
            </div>{" "}
          </div>{" "}
          <div className={"loadingBanner"} id={"loadingFlightBanner"}>
            {" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
}
