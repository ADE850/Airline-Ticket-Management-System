import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import "./Results.css";

export function Results() {
  const location = useLocation();
  const query = new URLSearchParams(location.search);

  const from = query.get("from") || "";
  const to = query.get("to") || "";
  const date = query.get("date") || "";

  const [flights, setFlights] = useState([]);

  useEffect(() => {
    fetch("http://localhost:7000/flights")
      .then(res => res.json())
      .then(data => {
        const filtered = data.filter(f =>
          f.from.toLowerCase().includes(from.toLowerCase()) &&
          f.to.toLowerCase().includes(to.toLowerCase())
        );
        setFlights(filtered);
      });
  }, [from, to]);

  return (
    <div className="results-container">
      <h1>Available Flights</h1>

      {flights.length === 0 ? <p>No flights found.</p> : null}

      {flights.map(flight => (
        <div key={flight.id} className="flight-card">
          <div className="left">
            <h3>{flight.from} → {flight.to}</h3>
            <p>Date: {flight.date}</p>
          </div>

          <div className="right">
            <p className="price">${flight.price}</p>
            <Link to={`/flight/${flight.id}`} className="btn-details">
              View
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
