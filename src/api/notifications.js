import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:3001" });

export async function createNotification({ type, message, link }) {
  try {
    const response = await api.post("/notifications", {
      type,
      message,
      link: link || "",
      createdAt: new Date().toISOString(),
      read: false,
    });
    return response.data;
  } catch (error) {
    return null;
  }
}

export async function fetchNotifications() {
  const response = await api.get("/notifications", { params: { _sort: "id", _order: "desc", _limit: 50 } });
  return response.data;
}

export async function fetchUnreadCount() {
  const response = await api.get("/notifications", { params: { read: false } });
  return response.data.length;
}

export async function markRead(id) {
  await api.patch(`/notifications/${id}`, { read: true });
}

export async function markAllRead(notifications) {
  const unread = notifications.filter((item) => !item.read);
  await Promise.all(unread.map((item) => api.patch(`/notifications/${item.id}`, { read: true })));
}