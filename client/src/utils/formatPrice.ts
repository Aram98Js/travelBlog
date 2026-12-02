import type { Currency } from "../context/CurrencyContext";

const currencySymbols: Record<Currency, string> = {
  USD: "$",
  AMD: "֏",
  EUR: "€",
  RUB: "₽",
};

const formatPrice = (
  price: number,
  currency: Currency,
  rates: Record<Currency, number>
) => {
  const convertedPrice = price * rates[currency];

  return `${currencySymbols[currency]}${convertedPrice.toLocaleString("en-US", {
    maximumFractionDigits: 2,
  })}`;
};

export default formatPrice;