import api from "./axios";

export const getRooms = () => api.get("/api/rooms");
export const getRoom = (id: number) => api.get(`/api/rooms/${id}`);
