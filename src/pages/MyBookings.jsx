import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { getUserBookings, getFlightById } from "../api/bookings";

export default function MyBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const load = async () => {
      try {
        const items = await getUserBookings(user.id);

        // загрузить данные рейсов для каждого booking
        const detailed = [];
        for (let b of items) {
          const flight = await getFlightById(b.flightId);
          detailed.push({ ...b, flight });
        }

        setBookings(detailed);
      } catch (err) {
        console.error("Error loading bookings", err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [user]);

  if (loading) return <h3 className="text-center mt-5">Loading...</h3>;

  return (
    <div className="container mt-4">
      <h2>My Bookings</h2>

      {bookings.length === 0 && (
        <p className="text-muted mt-3">You have no bookings yet.</p>
      )}

      {bookings.map((b) => (
        <div key={b.id} className="card mt-3 shadow-sm">
          <div className="card-body">
            <h5 className="card-title">{b.flight.from} → {b.flight.to}</h5>
            <p className="card-text">
              <b>Airline:</b> {b.flight.airline}<br />
              <b>Date:</b> {b.flight.date}<br />
              <b>Price:</b> ${b.flight.price}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
