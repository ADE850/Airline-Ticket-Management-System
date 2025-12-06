import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext.jsx";

export function Flight() {
  const { id } = useParams();
  const [flight, setFlight] = useState(null);
  const API = "http://localhost:7000";
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    axios.get(`${API}/flights/${id}`).then(res => setFlight(res.data)).catch(() => setFlight(null));
  }, [id]);

  const handleBook = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    // go to checkout
    navigate(`/checkout/${id}`);
  };

  if (!flight) return <div>Loading flight...</div>;

  return (
    <div className="card p-3">
      <h4>{flight.from} → {flight.to}</h4>
      <p className="text-muted">{flight.airline} • {flight.date} • {flight.time}</p>
      <div className="d-flex justify-content-between align-items-center">
        <div className="h4">${flight.price}</div>
        <div>
          <button className="btn btn-success me-2" onClick={handleBook}>Book</button>
          <Link to="/results" className="btn btn-link">Back</Link>
        </div>
      </div>
    </div>
  );
}
