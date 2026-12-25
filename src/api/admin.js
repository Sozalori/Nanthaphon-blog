import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:3001" });

export async function fetchAllProducts() {
  const [singles, boosters] = await Promise.all([api.get("/singles"), api.get("/boosters")]);
  return [
    ...singles.data.map((item) => ({ ...item, type: "singles" })),
    ...boosters.data.map((item) => ({ ...item, type: "boosters" })),
  ];
}

export async function codeTaken(code, own) {
  const all = await fetchAllProducts();
  return all.some(
    (item) =>
      item.code.toLowerCase() === code.toLowerCase() &&
      !(own && item.type === own.type && String(item.id) === String(own.id))
  );
}

export async function createProduct(type, data) {
  const response = await api.post(`/${type}`, data);
  return response.data;
}

export async function updateProduct(type, id, data) {
  const response = await api.patch(`/${type}/${id}`, data);
  return response.data;
}

export async function deleteProduct(type, id) {
  await api.delete(`/${type}/${id}`);
}