import axios from "axios";

const API = "http://localhost:3001";

export async function fetchSets() {
  const res = await axios.get(`${API}/sets`, { params: { _sort: "id", _order: "desc" } });
  return res.data;
}

export async function fetchSetCounts() {
  const [singles, boosters] = await Promise.all([
    axios.get(`${API}/singles`),
    axios.get(`${API}/boosters`),
  ]);
  const counts = {};
  [...singles.data, ...boosters.data].forEach((p) => {
    counts[p.set] = (counts[p.set] || 0) + 1;
  });
  return counts;
}

export async function setCodeTaken(code) {
  const res = await axios.get(`${API}/sets`, { params: { code } });
  return res.data.length > 0;
}

export async function createSet(data) {
  const res = await axios.post(`${API}/sets`, data);
  return res.data;
}

export async function updateSet(id, data) {
  const res = await axios.patch(`${API}/sets/${id}`, data);
  return res.data;
}

export async function deleteSet(id) {
  await axios.delete(`${API}/sets/${id}`);
}