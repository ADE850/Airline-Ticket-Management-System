import axios from "axios";

const API = "http://localhost:7000";

export const createBooking = async (userId, flightId) => {
  const res = await axios.post(`${API}/bookings`, {
    userId,
    flightId,
    date: new Date().toISOString()
  });

  return res.data;
};

export const getUserBookings = async (userId) => {
  const res = await axios.get(`${API}/bookings`, {
    params: { userId }
  });
  return res.data;
};

export const getFlightById = async (id) => {
  const res = await axios.get(`${API}/flights/${id}`);
  return res.data;
};
