import { useEffect, useState } from "react";
import { CategoryChips } from "./CategoryChips";
import { ProductGrid } from "./ProductGrid";
import { ProductStatus } from "./ProductStatus";
import { SkeletonList } from "./ProductSkeleton";
import { useProducts } from "../hooks/useProducts";

export function RecentSingles({ categories, search, onAddToCart }) {
  const [category, setCategory] = useState(categories[0]);
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);
  const { items, status, hasMore, retry } = useProducts("singles", { category, search, sort, page, limit: 6 });

  useEffect(() => {
    setPage(1);
  }, [search]);

  function changeCategory(next) {
    setCategory(next);
    setPage(1);
  }

  function changeSort(event) {
    setSort(event.target.value);
    setPage(1);
  }

  const title = search ? `Results for "${search}"` : "Recent Singles";

  return (
    <section id="fresh-listings" className="mx-auto max-w-340 px-4 py-8 md:px-8 md:py-10">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="h-9 w-1 rounded-full bg-shop-primary" />
          <div>
            <h2 className="font-headline text-headline-lg-mobile text-shop-text md:text-headline-lg">{title}</h2>
            <p className="text-body-md text-shop-text-variant">[Recent additions to the binder.]</p>
          </div>
        </div>
        <label className="flex items-center gap-2 text-label-md font-label text-shop-text-variant">
          Sort by
          <select
            value={sort}
            onChange={changeSort}
            className="min-h-10 rounded-lg border border-shop-outline bg-shop-card px-3 text-body-md text-shop-text focus:border-shop-primary focus:outline-none"
          >
            <option value="">Default</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </label>
      </div>
      <CategoryChips categories={categories} selected={category} onSelect={changeCategory} />
      <div className="mt-5">
        <ProductGrid products={items} onAddToCart={onAddToCart} />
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
      </div>
    </section>
  );
}