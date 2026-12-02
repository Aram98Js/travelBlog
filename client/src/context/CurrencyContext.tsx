
import { createContext, useState, useEffect } from "react";
import type { ReactNode } from "react";

export type Currency = "USD" | "AMD" | "EUR" | "RUB";

interface CurrencyContextType {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  rates: Record<Currency, number>;
  loading: boolean;
}

const CurrencyContext = createContext<CurrencyContextType | null>(null);

export const CurrencyProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [currency, setCurrency] = useState<Currency>("USD");

  const [rates, setRates] = useState<Record<Currency, number>>({
    USD: 1,
    AMD: 0,
    EUR: 0,
    RUB: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getRates = async () => {
      try {
        const response = await fetch(
          "https://open.er-api.com/v6/latest/USD"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch exchange rates");
        }

        const data = await response.json();

        if (data.result !== "success") {
          throw new Error("Exchange rate API error");
        }

        setRates({
          USD: 1,
          AMD: data.rates.AMD,
          EUR: data.rates.EUR,
          RUB: data.rates.RUB,
        });
      } catch (error) {
        console.error("Currency error:", error);
      } finally {
        setLoading(false);
      }
    };

    getRates();
  }, []);

  return (
    <CurrencyContext.Provider
      value={{ currency, setCurrency, rates, loading }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export default CurrencyContext;
