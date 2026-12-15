import { useId, useState } from "react";

const CURRENCIES = [
  ["GBP", "£ Pound"],
  ["EUR", "€ Euro"],
  ["USD", "$ Dollar"],
];

// A number from a text field; blank or invalid counts as 0.
const num = (v) => {
  const n = parseFloat(v);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

// What a delivery app's commission costs a restaurant, per order and per
// year, and what moving some of those orders to its own website would keep.
// Everything is worked out in the browser; nothing is sent anywhere.
const CommissionCalculator = () => {
  const id = useId();
  const [currency, setCurrency] = useState("GBP");
  const [order, setOrder] = useState("25");
  const [orders, setOrders] = useState("100");
  const [rate, setRate] = useState("30");
  const [moved, setMoved] = useState("25");

  const whole = new Intl.NumberFormat("en-GB", { style: "currency", currency, maximumFractionDigits: 0 });
  const exact = new Intl.NumberFormat("en-GB", { style: "currency", currency, minimumFractionDigits: 2 });
  const share = Math.min(num(rate), 100) / 100;
  const perOrder = num(order) * share;
  const perYear = perOrder * num(orders) * 52;
  const kept = perYear * (Math.min(num(moved), 100) / 100);

  const field = (key, label, value, set, props = {}) => (
    <div>
      <label htmlFor={`${id}-${key}`} className="calc-label">
        {label}
      </label>
      <input
        id={`${id}-${key}`}
        className="field"
        type="number"
        inputMode="decimal"
        min="0"
        value={value}
        onChange={(e) => set(e.target.value)}
        {...props}
      />
    </div>
  );

  return (
    <form className="calc" onSubmit={(e) => e.preventDefault()} aria-labelledby={`${id}-title`}>
      <p id={`${id}-title`} className="display text-3xl">
        Commission calculator
      </p>
      <div className="calc-fields">
        <div>
          <label htmlFor={`${id}-currency`} className="calc-label">
            Currency
          </label>
          <select
            id={`${id}-currency`}
            className="field"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
          >
            {CURRENCIES.map(([code, name]) => (
              <option key={code} value={code}>
                {name}
              </option>
            ))}
          </select>
        </div>
        {field("order", "Average order value", order, setOrder, { step: "0.5" })}
        {field("orders", "Orders a week through the app", orders, setOrders, { step: "1" })}
        {field("rate", "Commission (%)", rate, setRate, { step: "1", max: "100" })}
        {field("moved", "Orders moved to your own website (%)", moved, setMoved, { step: "5", max: "100" })}
      </div>
      <output
        className="calc-result"
        htmlFor={["currency", "order", "orders", "rate", "moved"].map((k) => `${id}-${k}`).join(" ")}
        aria-live="polite"
      >
        <span>
          The app keeps <strong>{exact.format(perOrder)}</strong> of every order. That’s{" "}
          <strong>{whole.format(perYear)}</strong> a year.
        </span>
        <span>
          Moving {Math.min(num(moved), 100)}% of those orders to your own website keeps{" "}
          <strong>{whole.format(kept)}</strong> a year in your business, before your own costs
          for card payments and delivery.
        </span>
      </output>
      <p className="calc-note">Commission only, before VAT. A year is 52 weeks.</p>
    </form>
  );
};

export default CommissionCalculator;
