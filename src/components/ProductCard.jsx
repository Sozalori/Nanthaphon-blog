import { useState } from "react";
import { ConditionBadge } from "./ConditionBadge";
import { RarityBadge } from "./RarityBadge";
import { Icon } from "./Icon";

export function ProductCard({ product, variant = "single", onAddToCart }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const soldOut = product.stock === 0;
  const isBox = variant === "box";

  function handleAdd() {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  let label = "Add to Cart";
  let icon = "shopping_bag";
  let buttonStyle = "bg-shop-primary text-shop-on-primary hover:bg-shop-primary-hover";
  if (soldOut) {
    label = "Out of Stock";
    icon = "block";
    buttonStyle = "cursor-not-allowed bg-shop-card-low text-shop-muted";
  } else if (added) {
    label = "Added";
    icon = "check";
    buttonStyle = "bg-shop-success-container text-shop-on-success-container";
  }

  return (
    <article
      className={`flex h-full flex-col rounded-xl border border-shop-outline bg-shop-card p-3 shadow-sm transition-shadow hover:shadow-md md:p-4 ${
        soldOut ? "opacity-60 grayscale" : ""
      }`}
    >
      <a href="#product">
        <div className={`relative mb-3 w-full overflow-hidden rounded-lg bg-shop-card-low p-2 ${isBox ? "aspect-4/3" : "aspect-63/88"}`}>
          <img
            src={product.image}
            alt={product.name}
            className={`h-full w-full rounded-lg ${isBox ? "object-contain" : "object-cover shadow-sm"}`}
          />
          {soldOut && (
            <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 bg-shop-text py-2 text-center text-label-lg font-label text-shop-card">
              Out of Stock
            </span>
          )}
        </div>
      </a>
      {product.condition && (
        <div className="mb-2 flex flex-wrap items-center gap-1.5">
          <ConditionBadge condition={product.condition} />
          <RarityBadge rarity={product.rarity} rare={product.rare} />
          <span className="font-mono text-mono-sm text-shop-muted">[{product.language}]</span>
        </div>
      )}
      <a href="#product">
        <h3 className="text-title-md font-semibold text-shop-text">{product.name}</h3>
      </a>
      <p className="text-body-md text-shop-muted">{product.set}</p>
      <div className="mt-3 flex items-baseline justify-between">
        <span className="font-display text-title-lg text-shop-text tabular-nums">฿{product.price}</span>
        <span className="font-mono text-mono-sm text-shop-muted">{soldOut ? "Out of Stock" : `${product.stock} in stock`}</span>
      </div>
      <div className="mt-auto flex items-center gap-2 pt-4">
        <div className="inline-flex items-center rounded-lg border border-shop-outline">
          <button
            type="button"
            aria-label="Decrease quantity"
            disabled={soldOut || quantity <= 1}
            onClick={() => setQuantity(quantity - 1)}
            className="inline-flex size-8 items-center justify-center text-shop-text-variant hover:text-shop-text disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Icon name="remove" className="text-body-md" />
          </button>
          <span className="w-6 text-center text-label-lg font-label tabular-nums text-shop-text">{quantity}</span>
          <button
            type="button"
            aria-label="Increase quantity"
            disabled={soldOut || quantity >= product.stock}
            onClick={() => setQuantity(quantity + 1)}
            className="inline-flex size-8 items-center justify-center text-shop-text-variant hover:text-shop-text disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Icon name="add" className="text-body-md" />
          </button>
        </div>
        <button
          type="button"
          disabled={soldOut}
          onClick={handleAdd}
          className={`inline-flex min-h-8 flex-1 items-center justify-center gap-1 rounded-lg px-3 text-label-md font-label transition-colors ${buttonStyle}`}
        >
          <Icon name={icon} className="text-body-md" />
          <span>{label}</span>
        </button>
      </div>
    </article>
  );
}