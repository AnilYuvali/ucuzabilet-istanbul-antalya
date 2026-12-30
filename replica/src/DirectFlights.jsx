import { Icon } from "./FarePicker";
import FareSection from "./FareSection";
import { airlines } from "./monthlyFares";
import "./directFlights.css";

const headers = [
  "Hava Yolu",
  "Uçuş Tarihi ve Saati",
  "Durak Sayısı",
  "Bilet Fiyatı",
];
const flights = [
  {
    airline: "PC",
    date: "5 Ocak 2027",
    day: "05.01.2027",
    time: "06:15",
    price: "1.890 TL",
  },
  {
    airline: "TK",
    date: "5 Ocak 2027",
    day: "05.01.2027",
    time: "07:05",
    price: "2.450 TL",
  },
  {
    airline: "XQ",
    date: "5 Ocak 2027",
    day: "05.01.2027",
    time: "09:20",
    price: "1.790 TL",
  },
  {
    airline: "VF",
    date: "12 Ocak 2027",
    day: "12.01.2027",
    time: "21:55",
    price: "1.490 TL",
  },
];

// The airline's flight list on the day of the flight.
const flightsLink = ({ airline, day }) =>
  "?" + new URLSearchParams({ ucuslar: airline, tarih: day, sinif: "Ekonomi" });

export default function DirectFlights() {
  return (
    <FareSection
      id="direkt-ucuslar"
      className="direct-flights"
      labelledBy="direct-flights-heading"
    >
      <h3 className="fare-subheading" id="direct-flights-heading">
        İstanbul'dan Antalya'ya Direkt Uçuş Var mı?
      </h3>
      <div className="fc-copy">
        <p>
          Evet, İstanbul'dan Antalya'ya direkt uçuş var; İstanbul Havalimanı ve
          Sabiha Gökçen'den her gün 30'dan fazla aktarmasız sefer yapılıyor ve
          yolculuk yaklaşık 1 saat 15 dakika sürüyor.
        </p>
        <p>
          En fazla direkt uçuşu günde 12 seferle Türk Hava Yolları düzenliyor;
          onu 10 seferle Pegasus, 8 seferle AJet ve 5 seferle SunExpress
          izliyor.
        </p>
        <p>
          Direkt uçak bileti fiyatları AJet'te 1.490 TL'den, SunExpress'te 1.590
          TL'den, Pegasus'ta 1.690 TL'den, Türk Hava Yolları'nda 2.450 TL'den
          başlıyor.
        </p>
        <p>
          En yakın tarihli direkt uçuş 5 Ocak 2027 saat 06:15'te Pegasus ile
          1.890 TL, en ucuz direkt uçuş ise 12 Ocak 2027 saat 21:55'te AJet ile
          1.490 TL.
        </p>
      </div>
      <div className="direct-schedule">
        <table aria-labelledby="direct-flights-heading">
          <thead>
            <tr>
              {headers.map((heading) => (
                <th scope="col" key={heading}>
                  {heading}
                </th>
              ))}
              <th scope="col">
                <span className="tw-sr-only">Uçuş detayı</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {flights.map(({ airline, date, day, time, price }) => (
              <tr key={airline}>
                <th scope="row" data-label={headers[0]}>
                  <span className="direct-carrier">
                    <img
                      src={airlines[airline].logo}
                      width="16"
                      height="16"
                      alt=""
                    />
                    {airlines[airline].name}
                  </span>
                </th>
                <td data-label={headers[1]}>
                  <span className="direct-departure">
                    {date}
                    <span className="tw-sr-only">, </span>
                    <time>{time}</time>
                  </span>
                </td>
                <td data-label={headers[2]}>Direkt</td>
                <td data-label={headers[3]} className="direct-price">
                  {price}
                </td>
                <td className="direct-action">
                  <a
                    href={flightsLink({ airline, day })}
                    aria-label={`${airlines[airline].name}, ${date} ${time} uçuşunu gör`}
                  >
                    <Icon name="arrow" size={17} />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </FareSection>
  );
}
