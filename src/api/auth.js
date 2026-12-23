import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:3001" });

export async function emailExists(email) {
  const response = await api.get("/users", { params: { email } });
  return response.data.length > 0;
}

export async function registerUser({ name, email, password }) {
  const response = await api.post("/users", { name, email, password, phone: "", role: "member" });
  return response.data;
}

export async function loginUser(email, password) {
  const response = await api.get("/users", { params: { email, password } });
  return response.data[0] || null;
}