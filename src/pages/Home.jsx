import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

export function Home() {
  const navigate = useNavigate();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");

  const handleSearch = () => {
    navigate(`/results?from=${from}&to=${to}&date=${date}`);
  };

  return (
    <div className="home-container">

      <div className="search-box">
        <h1 className="title">Airline Tickets</h1>
        <p className="subtitle">Fast • Easy • Reliable</p>

        <div className="inputs">
          <input
            type="text"
            placeholder="From"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />

          <input
            type="text"
            placeholder="To"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <button onClick={handleSearch}>Search Flights</button>
        </div>
      </div>
    </div>
  );
}
