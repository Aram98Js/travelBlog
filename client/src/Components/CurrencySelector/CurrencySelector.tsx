import useCurrency from "../../hooks/useCurrency";
import  './currencySelector.scss'
const CurrencySelector = () => {
  const { currency, setCurrency } = useCurrency();

  return (
    <div className="currencySelector">
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value as "USD" | "AMD" | "EUR" | "RUB")}
      >
        <option value="USD">USD ($)</option>
        <option value="AMD">AMD (֏)</option>
        <option value="EUR">EUR (€)</option>
        <option value="RUB">RUB (₽)</option>
      </select>
    </div>
  );
};

export default CurrencySelector;