import axios from "axios";
import { createNotification } from "./notifications";

const api = axios.create({ baseURL: "http://localhost:3001" });

export async function emailExists(email) {
  const response = await api.get("/users", { params: { email } });
  return response.data.length > 0;
}

export async function registerUser({ name, email, password }) {
  const response = await api.post("/users", { name, email, password, phone: "", role: "member" });
  await createNotification({
    type: "new_member",
    message: `New member signed up: ${name}`,
    link: "",
  });
  return response.data;
}

export async function loginUser(email, password) {
  const response = await api.get("/users", { params: { email, password } });
  return response.data[0] || null;
}

export async function emailTakenByOther(email, ownId) {
  const response = await api.get("/users", { params: { email } });
  return response.data.some((user) => user.id !== ownId);
}

export async function updateProfile(id, { name, email, phone }) {
  const response = await api.patch(`/users/${id}`, { name, email, phone });
  return response.data;
}

export async function changePassword(id, currentPassword, newPassword) {
  const response = await api.get(`/users/${id}`);
  if (response.data.password !== currentPassword) {
    return false;
  }
  await api.patch(`/users/${id}`, { password: newPassword });
  return true;
}