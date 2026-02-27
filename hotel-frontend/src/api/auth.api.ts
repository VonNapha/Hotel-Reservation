import api from "./axios";

export const login = (data: { email: string; password: string }) =>
  api.post("/login", data);

export const logout = () => api.post("/logout");
