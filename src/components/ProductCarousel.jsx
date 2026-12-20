import { useRef } from "react";
import { ProductCard } from "./ProductCard";
import { ProductStatus } from "./ProductStatus";
import { Icon } from "./Icon";

export function ProductCarousel({ title, subtitle, variant, products, status, onRetry, onAddToCart }) {
  const trackRef = useRef(null);

  function slide(direction) {
    trackRef.current.scrollBy({ left: direction * 280, behavior: "smooth" });
  }

  return (
    <section className="mx-auto max-w-340 px-4 py-8 md:px-8 md:py-10">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-headline-lg-mobile text-shop-text md:text-headline-lg">{title}</h2>
          <p className="mt-1 text-body-md text-shop-text-variant">{subtitle}</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Scroll left"
            onClick={() => slide(-1)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-shop-outline bg-shop-card text-shop-text hover:border-shop-primary"
          >
            <Icon name="chevron_left" className="text-headline-md" />
          </button>
          <button
            type="button"
            aria-label="Scroll right"
            onClick={() => slide(1)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-shop-outline bg-shop-card text-shop-text hover:border-shop-primary"
          >
            <Icon name="chevron_right" className="text-headline-md" />
          </button>
        </div>
      </div>
      <ProductStatus status={status} itemCount={products.length} onRetry={onRetry} />
      <div ref={trackRef} className="flex snap-x gap-4 overflow-x-auto pb-4 scrollbar-none [&::-webkit-scrollbar]:hidden">
        {products.map((product) => (
          <div key={product.id} className="w-64 shrink-0 snap-start">
            <ProductCard product={product} variant={variant} onAddToCart={onAddToCart} />
          </div>
        ))}
      </div>
    </section>
  );
}