import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchSets } from "../api/sets";

export function SetFilter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sets, setSets] = useState([]);
  const game = searchParams.get("game") || "";
  const current = searchParams.get("set") || "";

  useEffect(() => {
    let ignore = false;
    fetchSets()
      .then((data) => {
        if (!ignore) setSets(data);
      })
      .catch(() => {});
    return () => {
      ignore = true;
    };
  }, []);

  const visible = sets.filter((item) => !game || item.game === game);

  if (visible.length === 0) return null;

  function choose(code) {
    const next = new URLSearchParams(searchParams);
    if (code) {
      next.set("set", code);
    } else {
      next.delete("set");
    }
    setSearchParams(next);
  }

  function chipClass(active) {
    return `shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
      active
        ? "bg-shop-primary text-shop-on-primary"
        : "border border-shop-outline bg-white text-shop-text hover:bg-shop-card-low"
    }`;
  }

  return (
    <div className="flex items-center gap-3 overflow-x-auto pb-1">
      <span className="shrink-0 text-sm font-semibold text-shop-text-variant">Set</span>
      <button type="button" aria-pressed={current === ""} onClick={() => choose("")} className={chipClass(current === "")}>
        All sets
      </button>
      {visible.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={current === item.code}
          onClick={() => choose(item.code)}
          className={chipClass(current === item.code)}
        >
          {item.code}
        </button>
      ))}
    </div>
  );
}