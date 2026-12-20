import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "./Icon";

export function ProductCard({ product, variant = "single", onAddToCart }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const soldOut = product.stock === 0;
  const isBox = variant === "box";
  const detailPath = `/${isBox ? "boxes" : "singles"}/${product.id}`;
  const title = isBox ? `${product.name} ${product.set}` : product.name;
  const stockText = soldOut ? "Out of Stock" : `${product.stock} in stock`;
  const badgeStyle = product.badge === "Hot" ? "bg-shop-hot text-white" : "bg-shop-primary text-shop-on-primary";

  function handleAdd() {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  let label = "Add to Cart";
  let icon = "shopping_cart";
  let buttonStyle = "bg-shop-primary text-shop-on-primary hover:bg-shop-primary-hover";
  if (soldOut) {
    label = "Out of Stock";
    icon = "block";
    buttonStyle = "cursor-not-allowed bg-shop-card-high text-shop-muted";
  } else if (added) {
    label = "Added";
    icon = "check";
    buttonStyle = "bg-shop-success-container text-shop-on-success-container";
  }

  return (
    <article
      className={`flex h-full flex-col rounded-xl border border-shop-outline bg-shop-card p-3 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 ${
        soldOut ? "opacity-60 grayscale" : ""
      }`}
    >
      <Link to={detailPath}>
        <div className={`relative mb-2.5 w-full overflow-hidden rounded-lg bg-shop-card-low ${isBox ? "aspect-4/3" : "aspect-63/88"}`}>
          <img
            src={product.image}
            alt={product.name}
            className={`h-full w-full ${isBox ? "object-contain p-2" : "object-cover"}`}
          />
          {product.badge && !soldOut && (
            <span className={`absolute top-2 left-2 rounded-full px-2.5 py-0.5 text-label-md font-label ${badgeStyle}`}>
              {product.badge}
            </span>
          )}
          {soldOut && (
            <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 bg-shop-text py-2 text-center text-label-lg font-label text-white">
              Out of Stock
            </span>
          )}
        </div>
      </Link>
      <Link to={detailPath}>
        <h3 className="truncate text-label-lg font-label text-shop-text">{title}</h3>
      </Link>
      {!isBox && (
        <div className="mt-0.5 flex items-center justify-between gap-2">
          <span className="font-mono text-mono-sm text-shop-text-variant">{product.code}</span>
          <span className="text-label-md font-label text-shop-muted">{stockText}</span>
        </div>
      )}
      <div className="mt-1 flex items-center justify-between gap-2">
        <span className="text-title-md font-semibold text-shop-text tabular-nums">฿{product.price}</span>
        {isBox && <span className="text-label-md font-label text-shop-muted">{stockText}</span>}
      </div>
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-3">
        <div className="inline-flex items-center rounded-lg border border-shop-outline bg-shop-card-low">
          <button
            type="button"
            aria-label="Decrease quantity"
            disabled={soldOut || quantity <= 1}
            onClick={() => setQuantity(quantity - 1)}
            className="inline-flex size-8 items-center justify-center text-shop-text-variant hover:text-shop-primary disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Icon name="remove" className="text-body-lg" />
          </button>
          <span className="w-6 text-center font-mono text-mono-sm text-shop-text tabular-nums">{quantity}</span>
          <button
            type="button"
            aria-label="Increase quantity"
            disabled={soldOut || quantity >= product.stock}
            onClick={() => setQuantity(quantity + 1)}
            className="inline-flex size-8 items-center justify-center text-shop-text-variant hover:text-shop-primary disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Icon name="add" className="text-body-lg" />
          </button>
        </div>
        <button
          type="button"
          disabled={soldOut}
          onClick={handleAdd}
          className={`inline-flex min-h-8 min-w-28 flex-1 items-center justify-center gap-1 rounded-lg px-3 text-label-md font-label transition-colors ${buttonStyle}`}
        >
          <Icon name={icon} className="text-body-lg" />
          <span>{label}</span>
        </button>
      </div>
    </article>
  );
}