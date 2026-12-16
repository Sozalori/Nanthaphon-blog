import { useEffect, useState } from "react";
import { fetchProducts } from "../api/products";

export function useProducts(type, { category, search, sort, page = 1, limit = 6 }) {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState("loading");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function load() {
      setStatus("loading");
      if (page === 1) {
        setItems([]);
      }
      try {
        const result = await fetchProducts(type, { category, search, sort, page, limit });
        if (ignore) {
          return;
        }
        setItems((previous) => (page === 1 ? result.items : [...previous, ...result.items]));
        setTotal(result.total);
        setStatus("success");
      } catch (error) {
        if (!ignore) {
          setStatus("error");
        }
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, [type, category, search, sort, page, limit, reloadKey]);

  return {
    items,
    status,
    hasMore: items.length < total,
    retry: () => setReloadKey(reloadKey + 1),
  };
}