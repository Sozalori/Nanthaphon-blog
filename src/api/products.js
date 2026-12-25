import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:3001" });

const categoryParams = {
  "All singles": {},
  Rare: { rarity: "Rare" },
  Holo: { rarity: "Holo" },
  "Under ฿100": { price_lte: 99 },
};

const sortParams = {
  "price-asc": { _sort: "price", _order: "asc" },
  "price-desc": { _sort: "price", _order: "desc" },
  newest: { _sort: "id", _order: "desc" },
};

export async function fetchProducts(type, { category, search, sort, game, setCode, page, limit }) {
  const params = {
    _page: page,
    _limit: limit,
    ...categoryParams[category],
    ...sortParams[sort],
    status_ne: "draft",
  };
  if (game) {
    params.game = game;
  }
  if (setCode) {
    params.set = setCode;
  }
  if (search) {
    params.q = search;
  }
  const response = await api.get(`/${type}`, { params });
  return { items: response.data, total: Number(response.headers["x-total-count"]) };
}

export async function fetchProductById(type, id) {
  const response = await api.get(`/${type}/${id}`);
  return response.data;
}