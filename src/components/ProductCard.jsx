import { ConditionBadge } from "./ConditionBadge";
import { RarityBadge } from "./RarityBadge";

// prop: product (object จาก data/shop.js)
export function ProductCard({ product }) {
  return (
    <a
      href="#product"
      className="group flex h-full flex-col rounded-xl border border-shop-outline bg-shop-card p-3 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-shop-outline-variant hover:shadow-md md:p-4"
    >
      <div className="mb-4 aspect-63/88 w-full overflow-hidden rounded-lg bg-shop-card-low p-2 md:p-3">
        <img src={product.image} alt={product.name} className="h-full w-full rounded-lg object-cover shadow-sm" />
      </div>
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <ConditionBadge condition={product.condition} />
          <RarityBadge rarity={product.rarity} rare={product.rare} />
        </div>
        <span className="font-mono text-mono-sm text-shop-muted">[{product.language}]</span>
      </div>
      <h3 className="text-title-md font-semibold text-shop-text">{product.name}</h3>
      <p className="text-body-md text-shop-muted">{product.set}</p>
      <div className="mt-auto flex items-baseline justify-between pt-4">
        <span className="font-display text-title-lg text-shop-text tabular-nums">฿{product.price}</span>
        <span className="font-mono text-mono-sm text-shop-muted">{product.stock} in stock</span>
      </div>
    </a>
  );
}