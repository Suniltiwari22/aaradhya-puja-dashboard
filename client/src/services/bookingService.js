
import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8000/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Fetch all bookings from MongoDB
export const getBookings = async () => {
  const response = await api.get("/bookings");
  return response.data.data;
};

// Fetch one booking
export const getBookingById = async (id) => {
  const response = await api.get(`/bookings/${id}`);
  return response.data.data;
};

// Create a booking
export const createBooking = async (bookingData) => {
  const response = await api.post("/bookings", bookingData);
  return response.data.data;
};

// Update complete booking
export const updateBooking = async (id, bookingData) => {
  const response = await api.put(`/bookings/${id}`, bookingData);
  return response.data.data;
};

// Update booking status
export const updateBookingStatus = async (id, status) => {
  const response = await api.patch(`/bookings/${id}/status`, {
    status,
  });
  return response.data.data;
};

// Delete Booking 
export const deleteBooking = async (id) => {
  const response = await api.delete(`/bookings/${id}`);
  return response.data;
};

export default api;
