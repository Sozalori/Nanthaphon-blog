import { useRef } from "react";
import { Link } from "react-router-dom";
import { ProductCard } from "./ProductCard";
import { ProductStatus } from "./ProductStatus";
import { Icon } from "./Icon";

const arrowStyle =
  "inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-shop-outline bg-shop-card text-shop-text shadow-sm hover:bg-shop-primary-container hover:text-shop-primary";

export function ProductCarousel({ title, subtitle, variant, products, status, onRetry, onAddToCart, viewAllTo }) {
  const trackRef = useRef(null);

  function slide(direction) {
    trackRef.current.scrollBy({ left: direction * 256, behavior: "smooth" });
  }

  return (
    <section className="mx-auto max-w-340 px-4 py-8 md:px-8 md:py-10">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="h-9 w-1 rounded-full bg-shop-primary" />
          <div>
            <h2 className="font-headline text-headline-lg-mobile text-shop-text md:text-headline-lg">{title}</h2>
            <p className="text-body-md text-shop-text-variant">{subtitle}</p>
          </div>
        </div>
        <Link
          to={viewAllTo}
          className="inline-flex shrink-0 items-center gap-1 text-label-lg font-label text-shop-primary hover:underline"
        >
          View all
          <Icon name="arrow_forward" className="text-body-lg" />
        </Link>
      </div>
      <div className="flex items-center gap-2 md:gap-3">
        <button type="button" aria-label="Scroll left" onClick={() => slide(-1)} className={arrowStyle}>
          <Icon name="chevron_left" className="text-headline-md" />
        </button>
        <div className="min-w-0 flex-1">
          <ProductStatus status={status} itemCount={products.length} onRetry={onRetry} layout="row" />
          <div ref={trackRef} className="flex snap-x gap-4 overflow-x-auto py-2 scrollbar-none [&::-webkit-scrollbar]:hidden">
            {products.map((product) => (
              <div key={product.id} className="w-60 shrink-0 snap-start">
                <ProductCard product={product} variant={variant} onAddToCart={onAddToCart} />
              </div>
            ))}
          </div>
        </div>
        <button type="button" aria-label="Scroll right" onClick={() => slide(1)} className={arrowStyle}>
          <Icon name="chevron_right" className="text-headline-md" />
        </button>
      </div>
    </section>
  );
}