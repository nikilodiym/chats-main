import React, { useEffect, useState } from "react";

const ExchangeRate = () => {
  const [balance, setBalance] = useState(0);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Example async function to get data (replace with your real one)
  const getData = async () => {
    // simulate API call
    return { balance: 1500 };
  };

  useEffect(() => {
    const getBalanceData = async () => {
      try {
        const result = await getData();
        if (result && result.balance !== undefined) {
          setBalance(result.balance);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    getBalanceData();
  }, []);

  return (
    <div>
      <h2>Exchange Rate</h2>
      <p>Balance: {balance}</p>
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
        }}
      >
        <div>
          <label>Start Date: </label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>
        <div>
          <label>End Date: </label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default ExchangeRate;
