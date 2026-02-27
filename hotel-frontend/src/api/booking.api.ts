import api from "./axios";

export const createBooking = (data: any) =>
  api.post("/api/bookings", data);

export const myBookings = () =>
  api.get("/api/my-bookings");
