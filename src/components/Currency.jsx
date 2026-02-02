import React, { useState } from "react";

const Currencies = () => {
  const [currency, setCurrency] = useState("");

  // Major world currencies (USD included)
  const currencies = [
    "USD",
    "EUR",
    "GBP",
    "JPY",
    "AUD",
    "CAD",
    "CHF",
    "CNY",
    "INR",
    "PKR",
    "SAR",
    "AED",
    "TRY",
    "NZD",
    "SGD"
  ];

  return (
    <>
      <select
        id="currencySelect"
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
        className="focus:outline-none shadow-none border-l-2 border-gray-200"
      >
        <option value="">USD</option>
        {currencies.map((cur, index) => (
          <option key={index} value={cur}>
            {cur}
          </option>
        ))}
      </select>
      </>
  );
};

export default Currencies;
