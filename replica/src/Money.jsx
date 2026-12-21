import { createContext, useContext } from "react";
import rates from "./rates.json";
export const Currency = createContext("TL");
export function convert(value, unit) {
  return Number(value) / (rates[unit] || 1);
}
export function Money({ amount, precise = false }) {
  const unit = useContext(Currency);
  const [whole, fraction] = convert(amount, unit)
    .toLocaleString("tr-TR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
    .split(",");
  return (
    <span className="currencyChangeArea">
      <i className="integers">{whole}</i>
      {precise && (
        <>
          <i className="decimal-point">,</i>
          <i className="decimals">{fraction}</i>
        </>
      )}
      &nbsp;<i className="currency">{unit}</i>
    </span>
  );
}
