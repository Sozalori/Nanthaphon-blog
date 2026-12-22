import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "./Icon";
import { features } from "../data/shop";

export function ProductDetail({ product, isBox, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const soldOut = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 3;
  const badgeStyle =
    product.badge === "Hot" ? "bg-shop-hot text-white" : "bg-shop-primary-container text-shop-on-primary-container";

  const description = isBox
    ? "[Short booster box description. Factory-sealed box stored away from sunlight and packed with bubble wrap in a rigid shipping box.]"
    : "[Short card description. Brand-new condition, inspected by hand, and shipped in a protective sleeve and rigid top-loader.]";

  const specs = isBox
    ? [
        { label: "Set", value: product.set },
        { label: "Code", value: product.code, mono: true },
      ]
    : [
        { label: "Set", value: product.set },
        { label: "Code", value: product.code, mono: true },
        { label: "Language", value: product.language },
        { label: "Condition", value: `${product.condition} (Brand-new)` },
        { label: "Rarity", value: product.rarity },
      ];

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
    buttonStyle = "bg-green-700 text-white";
  }

  let stockStyle = "border border-shop-outline bg-shop-card text-shop-text-variant";
  let dotStyle = "bg-green-700";
  let stockText = `${product.stock} in stock`;
  if (soldOut) {
    dotStyle = "bg-shop-muted";
    stockText = "Out of Stock";
  } else if (lowStock) {
    stockStyle = "bg-shop-hot text-white";
    dotStyle = "hidden";
    stockText = `Only ${product.stock} left`;
  }

  return (
    <section className="mx-auto max-w-340 px-4 py-6 md:px-8 md:py-10">
      <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
        <div className={isBox ? "lg:col-span-7" : "lg:col-span-5"}>
          <div className="relative flex items-center justify-center rounded-xl border border-shop-outline bg-shop-card p-5 shadow-sm md:p-8">
            <div
              className={`relative w-full overflow-hidden rounded-lg border border-shop-outline bg-shop-card-low shadow-md ${
                isBox ? "aspect-4/3" : "aspect-63/88 max-w-90"
              } ${soldOut ? "opacity-70 grayscale" : ""}`}
            >
              <img
                src={product.image}
                alt={product.name}
                className={`h-full w-full ${isBox ? "object-contain" : "object-cover"}`}
              />
              {product.badge && !soldOut && (
                <span className={`absolute top-3 left-3 rounded-full px-3 py-1 text-label-md font-label shadow-sm ${badgeStyle}`}>
                  {product.badge}
                </span>
              )}
              {soldOut && (
                <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 bg-shop-text py-3 text-center text-label-lg font-label text-white">
                  Out of Stock
                </span>
              )}
            </div>
          </div>
        </div>

        <div className={`flex flex-col gap-5 ${isBox ? "lg:col-span-5" : "lg:col-span-7"}`}>
          <div>
            <Link
              to={isBox ? "/boxes" : "/singles"}
              className="inline-flex items-center gap-1.5 text-label-lg font-label text-shop-primary hover:underline"
            >
              <Icon name="arrow_back" className="text-body-lg" />
              {isBox ? "Back to boxes" : "Back to singles"}
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-shop-success-container px-3 py-1 text-label-md font-label text-shop-on-success-container">
              {isBox ? "Sealed" : product.condition}
            </span>
            {!isBox && (
              <span className="inline-flex items-center rounded-full bg-shop-primary-container px-3 py-1 text-label-md font-label text-shop-on-primary-container">
                {product.rarity}
              </span>
            )}
            {product.language && (
              <span className="inline-flex items-center rounded-full border border-shop-outline bg-shop-card px-3 py-1 text-label-md font-label text-shop-text-variant">
                {product.language}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <h1 className="font-display text-display-lg-mobile text-shop-text">{product.name}</h1>
            <p className="font-mono text-mono-sm text-shop-text-variant">
              {product.set} · {product.code}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="font-display text-display-lg-mobile text-shop-text tabular-nums">
              ฿{product.price.toLocaleString()}
            </span>
            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-label-md font-label ${stockStyle}`}>
              <span className={`size-2 rounded-full ${dotStyle}`} />
              {stockText}
            </span>
          </div>

          <p className="max-w-xl text-body-lg text-shop-text-variant">{description}</p>

          <div className="flex flex-col gap-2.5 pt-1">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex h-12 items-center rounded-full border border-shop-outline bg-shop-card px-1 shadow-sm">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  disabled={soldOut || quantity <= 1}
                  onClick={() => setQuantity(quantity - 1)}
                  className="inline-flex size-9 items-center justify-center rounded-full text-shop-text-variant hover:bg-shop-card-low disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Icon name="remove" className="text-body-lg" />
                </button>
                <span className="w-10 text-center font-mono text-mono-sm text-shop-text tabular-nums">{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  disabled={soldOut || quantity >= product.stock}
                  onClick={() => setQuantity(quantity + 1)}
                  className="inline-flex size-9 items-center justify-center rounded-full text-shop-text hover:bg-shop-card-low hover:text-shop-primary disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Icon name="add" className="text-body-lg" />
                </button>
              </div>
              <button
                type="button"
                disabled={soldOut}
                onClick={handleAdd}
                className={`inline-flex h-12 min-w-60 max-w-xs flex-1 items-center justify-center gap-2 rounded-full px-6 text-label-lg font-label shadow-sm transition-colors ${buttonStyle}`}
              >
                <Icon name={icon} className="text-headline-md" />
                <span>{label}</span>
              </button>
            </div>
            {added && (
              <Link to="/cart" className="inline-flex items-center gap-1 text-label-lg font-label text-shop-primary hover:underline">
                View cart
                <Icon name="arrow_forward" className="text-body-lg" />
              </Link>
            )}
          </div>

          <div className="rounded-xl border border-shop-outline bg-shop-card p-5 shadow-sm">
            <h2 className="mb-3 font-headline text-title-md text-shop-text">{isBox ? "Box Specifications" : "Card Specifications"}</h2>
            <div className="divide-y divide-shop-outline">
              {specs.map((spec) => (
                <div key={spec.label} className="flex items-center justify-between py-2.5">
                  <span className="text-body-md text-shop-text-variant">{spec.label}</span>
                  <span className={spec.mono ? "font-mono text-mono-sm text-shop-text" : "text-label-lg font-label text-shop-text"}>
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {features.slice(0, 3).map((feature) => (
              <div
                key={feature.title}
                className="flex items-center gap-2.5 rounded-xl border border-shop-outline bg-shop-card p-3 shadow-sm"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-shop-primary-container text-shop-primary">
                  <Icon name={feature.icon} className="text-body-lg" />
                </span>
                <span className="text-label-md font-label text-shop-text">{feature.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}