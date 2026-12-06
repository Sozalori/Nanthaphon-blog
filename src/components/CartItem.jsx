import { ConditionBadge } from "./ConditionBadge";
import { RarityBadge } from "./RarityBadge";
import { Icon } from "./Icon";

// props: product, quantity
export function CartItem({ product, quantity }) {
  return (
    <article className="flex flex-wrap items-center gap-4 rounded-xl border border-shop-outline bg-shop-card p-4 shadow-sm md:flex-nowrap md:gap-5 md:p-5">
      <div className="aspect-63/88 w-20 shrink-0 overflow-hidden rounded-lg bg-shop-card-low p-1.5">
        <img src={product.image} alt={product.name} className="h-full w-full rounded-lg object-cover" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex flex-wrap items-center gap-2">
          <ConditionBadge condition={product.condition} />
          <RarityBadge rarity={product.rarity} rare={product.rare} />
          <span className="font-mono text-mono-sm text-shop-muted">[{product.language}]</span>
        </div>
        <h2 className="text-title-md font-semibold text-shop-text">{product.name}</h2>
        <p className="text-body-md text-shop-muted">
          {product.set} · {product.code}
        </p>
      </div>

      <div className="inline-flex min-h-11 items-center rounded-xl border border-shop-outline bg-shop-card-high">
        <button type="button" aria-label="Decrease quantity" className="inline-flex size-11 items-center justify-center text-shop-text-variant hover:text-shop-text">
          <Icon name="remove" className="text-body-lg" />
        </button>
        <span className="w-8 text-center text-title-md font-semibold text-shop-text tabular-nums">{quantity}</span>
        <button type="button" aria-label="Increase quantity" className="inline-flex size-11 items-center justify-center text-shop-text-variant hover:text-shop-text">
          <Icon name="add" className="text-body-lg" />
        </button>
      </div>

      <p className="w-24 text-right font-display text-title-lg text-shop-text tabular-nums">฿{product.price * quantity}</p>

      <button type="button" aria-label="Remove item" className="inline-flex size-11 items-center justify-center rounded-xl border border-shop-outline bg-shop-card text-shop-text-variant hover:border-shop-outline-variant hover:text-shop-text">
        <Icon name="delete_outline" className="text-body-lg" />
      </button>
    </article>
  );
}