import { useState } from "react";
import { ProductGrid } from "../components/ProductGrid";
import { ProductStatus } from "../components/ProductStatus";
import { SkeletonList } from "../components/ProductSkeleton";
import { useProducts } from "../hooks/useProducts";

export function BoxesPage({ onAddToCart }) {
  const [page, setPage] = useState(1);
  const { items, status, hasMore, retry } = useProducts("boosters", { page, limit: 6 });

  return (
    <section className="mx-auto max-w-340 px-4 py-8 md:px-8 md:py-10">
      <div className="mb-5 flex items-center gap-3">
        <span className="h-9 w-1 rounded-full bg-shop-primary" />
        <div>
          <h1 className="font-headline text-headline-lg-mobile text-shop-text md:text-headline-lg">Booster Boxes</h1>
          <p className="text-body-md text-shop-text-variant">Get your favorite booster boxes today!</p>
        </div>
      </div>
      <ProductGrid products={items} variant="box" onAddToCart={onAddToCart} />
      <ProductStatus status={status} itemCount={items.length} onRetry={retry} />
      {status === "loading" && page > 1 && (
        <div className="mt-4">
          <SkeletonList layout="grid" count={4} />
        </div>
      )}
      {status === "success" && hasMore && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setPage(page + 1)}
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-shop-outline bg-shop-card px-8 text-label-lg font-label text-shop-text hover:border-shop-primary hover:text-shop-primary"
          >
            Load more
          </button>
        </div>
      )}
    </section>
  );
}