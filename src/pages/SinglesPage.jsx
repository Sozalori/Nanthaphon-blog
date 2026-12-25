import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CategoryChips } from "../components/CategoryChips";
import { Icon } from "../components/Icon";
import { ProductGrid } from "../components/ProductGrid";
import { ProductStatus } from "../components/ProductStatus";
import { SetFilter } from "../components/SetFilter";
import { SkeletonList } from "../components/ProductSkeleton";
import { useProducts } from "../hooks/useProducts";
import { games } from "../data/games";

export function SinglesPage({ categories, onAddToCart }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || categories[0];
  const sort = searchParams.get("sort") || "";
  const search = searchParams.get("search") || "";
  const game = searchParams.get("game") || "";
  const setCode = searchParams.get("set") || "";
  const gameName = games.find((item) => item.slug === game)?.name;
  const [page, setPage] = useState(1);
  const { items, status, hasMore, retry } = useProducts("singles", { category, search, sort, game, setCode, page, limit: 6 });

  useEffect(() => {
    setPage(1);
  }, [category, sort, search, game, setCode]);

  function updateParam(name, value) {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(name, value);
    } else {
      next.delete(name);
    }
    setSearchParams(next);
  }

  function changeCategory(next) {
    updateParam("category", next === categories[0] ? "" : next);
  }

  function changeSort(event) {
    updateParam("sort", event.target.value);
  }

  let title = "Singles";
  if (search) {
    title = `Results for "${search}"`;
  } else if (setCode) {
    title = `${setCode} Singles`;
  } else if (gameName) {
    title = `${gameName} Singles`;
  }

  return (
    <section className="mx-auto max-w-340 px-4 py-8 md:px-8 md:py-10">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="h-9 w-1 rounded-full bg-shop-primary" />
          <div>
            <h1 className="font-headline text-headline-lg-mobile text-shop-text md:text-headline-lg">{title}</h1>
            <p className="text-body-md text-shop-text-variant">
              [Every single in brand-new condition.]
              {search && (
                <Link to="/singles" className="ml-2 font-label text-shop-primary hover:underline">
                  Clear search
                </Link>
              )}
            </p>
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
            <option value="newest">Newest</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </label>
      </div>
      {gameName && (
        <div className="mb-4">
          <span className="inline-flex min-h-9 items-center gap-2 rounded-full bg-shop-primary-container px-3 text-label-lg font-label text-shop-on-primary-container">
            {gameName}
            <button type="button" aria-label="Clear game filter" onClick={() => updateParam("game", "")}>
              <Icon name="close" className="text-body-lg" />
            </button>
          </span>
        </div>
      )}
      <div className="mb-4">
        <SetFilter />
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