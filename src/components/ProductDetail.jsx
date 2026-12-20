import { ConditionBadge } from "./ConditionBadge";
import { RarityBadge } from "./RarityBadge";
import { Icon } from "./Icon";


export function ProductDetail({ product }) {
  const soldOut = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 3;

  const details = [
    { label: "Condition", value: product.condition },
    { label: "Rarity", value: product.rarity },
    { label: "Language", value: product.language },
    { label: "Set", value: product.set },
  ];

  return (
    <div className="mx-auto max-w-340 px-4 py-8 md:px-8 md:py-12">
      <a href="#home" className="mb-6 inline-flex min-h-11 items-center gap-2 text-label-lg font-label text-shop-text-variant hover:text-shop-text">
        <Icon name="arrow_back" className="text-body-lg" />
        <span>Back to listings</span>
      </a>

      <div className="grid items-start gap-8 md:grid-cols-[1.05fr_0.95fr] md:gap-14">
        <div className="rounded-xl border border-shop-outline bg-shop-card p-6 shadow-sm md:p-10">
          <div className="mx-auto aspect-63/88 w-full max-w-95 overflow-hidden rounded-lg bg-shop-card-low p-4">
            <img
              src={product.image}
              alt={product.name}
              className={`h-full w-full rounded-lg object-cover shadow-md ${soldOut ? "opacity-50 grayscale" : ""}`}
            />
          </div>
        </div>

        <div>
          <p className="font-mono text-mono-sm text-shop-muted">
            {product.code} · {product.set} · {product.language}
          </p>
          <h1 className="mt-2 font-display text-headline-lg-mobile text-shop-text md:text-headline-lg">{product.name}</h1>

          <div className="mt-4 flex items-center gap-2">
            <ConditionBadge condition={product.condition} />
            <RarityBadge rarity={product.rarity} rare={product.rare} />
          </div>

          <div className="mt-6 flex items-baseline gap-4">
            <p className="font-display text-headline-lg-mobile text-shop-text tabular-nums md:text-display-lg">฿{product.price}</p>
            <span className="font-mono text-mono-sm text-shop-muted">{soldOut ? "Sold out" : `${product.stock} in stock`}</span>
          </div>

          {lowStock && (
            <p className="mt-3 inline-flex rounded-full bg-shop-warning-container px-3 py-1 text-label-lg font-label text-shop-on-warning-container">
              Only {product.stock} left
            </p>
          )}

          <dl className="mt-8 grid grid-cols-2 gap-3">
            {details.map((detail) => (
              <div key={detail.label} className="rounded-xl border border-shop-outline bg-shop-card p-4">
                <dt className="text-label-md font-label text-shop-muted">{detail.label}</dt>
                <dd className="mt-1 text-title-md font-semibold text-shop-text">{detail.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex items-center gap-4">
            <div
              className={`inline-flex min-h-12 items-center rounded-xl border border-shop-outline bg-shop-card ${
                soldOut ? "opacity-50" : ""
              }`}
            >
              <button
                type="button"
                disabled={soldOut}
                aria-label="Decrease quantity"
                className="inline-flex size-11 items-center justify-center text-shop-text-variant hover:text-shop-text disabled:cursor-not-allowed"
              >
                <Icon name="remove" className="text-body-lg" />
              </button>
              <span className="w-10 text-center text-title-md font-semibold text-shop-text tabular-nums">1</span>
              <button
                type="button"
                disabled={soldOut}
                aria-label="Increase quantity"
                className="inline-flex size-11 items-center justify-center text-shop-text-variant hover:text-shop-text disabled:cursor-not-allowed"
              >
                <Icon name="add" className="text-body-lg" />
              </button>
            </div>


            <button
              type="button"
              disabled={soldOut}
              className={`inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl px-6 text-label-lg font-label transition-colors ${
                soldOut
                  ? "cursor-not-allowed bg-shop-card-low text-shop-muted"
                  : "bg-shop-primary text-shop-on-primary shadow-sm hover:bg-shop-primary-hover"
              }`}
            >
              <Icon name="shopping_bag" className="text-body-lg" />
              <span>{soldOut ? "Sold out" : "Add to cart"}</span>
            </button>
          </div>

          <aside className="mt-8 rounded-xl border border-shop-outline bg-shop-card p-6 shadow-sm">
            <h2 className="text-label-lg font-label text-shop-text">Seller notes</h2>
            <p className="mt-2 max-w-prose text-body-md text-shop-text-variant">
              [Short seller notes about card condition, centering, and sleeve protection. Ships in a rigid top-loader.]
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}