
import api from "./axios";

export const loginUser = (data) => api.post("/auth/login", data);

export const registerUser = (data) => api.post("/users", data);

export const getMe = () => api.get("/auth/me");
