import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext.jsx";
import { createBooking } from "../api/bookings";


export function Checkout() {
  const { id } = useParams();
  const API = "http://localhost:7000";
  const [flight, setFlight] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`${API}/flights/${id}`).then(res => setFlight(res.data)).catch(() => setFlight(null));
  }, [id]);

  const handleConfirm = async () => {
    // create a booking in json-server
    try {
      const booking = {
        flightId: flight.id,
        userId: user.id,
        createdAt: new Date().toISOString(),
        status: "confirmed",
        price: flight.price
      };
      await axios.post(`${API}/bookings`, booking);
      alert("Booking confirmed (mock).");
      navigate("/home");
    } catch (err) {
      console.error(err);
      alert("Failed to book.");
    }
  };

  if (!flight) return <div>Loading...</div>;

  return (
    <div className="card p-3" style={{ maxWidth: 600 }}>
      <h4>Checkout</h4>
      <p>{flight.from} → {flight.to} • {flight.date} • {flight.time}</p>
      <div className="mb-3">Price: <strong>${flight.price}</strong></div>
      <button className="btn btn-success" onClick={handleConfirm}>Confirm Booking</button>
    </div>
  );
}
