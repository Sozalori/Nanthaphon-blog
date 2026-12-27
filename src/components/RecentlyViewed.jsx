import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchProductById } from "../api/products";
import { baht } from "../utils/format";

const STORAGE_KEY = "recentlyViewed";
const MAX_ITEMS = 8;

function readStored() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    return [];
  }
}

export function RecentlyViewed({ type }) {
  const { productId } = useParams();
  const [items, setItems] = useState(readStored);

  useEffect(() => {
    let ignore = false;
    fetchProductById(type, productId)
      .then((product) => {
        if (ignore) {
          return;
        }
        const entry = {
          type,
          id: String(product.id),
          name: product.name,
          set: product.set,
          image: product.image,
          price: product.price,
        };
        const others = readStored().filter((item) => !(item.type === entry.type && item.id === entry.id));
        const next = [entry, ...others].slice(0, MAX_ITEMS);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        setItems(next);
      })
      .catch(() => {});
    return () => {
      ignore = true;
    };
  }, [type, productId]);

  function handleClear() {
    localStorage.removeItem(STORAGE_KEY);
    setItems([]);
  }

  const visible = items.filter((item) => !(item.type === type && item.id === String(productId)));

  if (visible.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto max-w-340 px-4 py-8 md:px-8">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="font-headline text-title-lg text-shop-text">Recently viewed</h2>
        <button type="button" onClick={handleClear} className="text-label-lg font-label text-shop-primary hover:underline">
          Clear
        </button>
      </div>
      <ul className="flex gap-4 overflow-x-auto pb-2">
        {visible.map((item) => (
          <li key={`${item.type}-${item.id}`} className="w-36 shrink-0">
            <Link
              to={item.type === "boosters" ? `/boxes/${item.id}` : `/singles/${item.id}`}
              className="block rounded-xl border border-shop-outline bg-shop-card p-2 hover:border-shop-primary"
            >
              <img src={item.image} alt={item.name} className="aspect-63/88 w-full rounded-lg bg-shop-card-low object-contain" />
              <p className="mt-2 truncate text-label-lg font-label text-shop-text">{item.name}</p>
              <p className="truncate font-mono text-mono-sm text-shop-text-variant">{item.set}</p>
              <p className="text-label-lg font-label text-shop-primary">{baht(item.price)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}