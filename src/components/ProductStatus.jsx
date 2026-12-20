import { SkeletonList } from "./ProductSkeleton";
import { Icon } from "./Icon";

export function ProductStatus({ status, itemCount, onRetry, layout = "grid" }) {
  if (status === "loading" && itemCount === 0) {
    return <SkeletonList layout={layout} count={layout === "row" ? 4 : 6} />;
  }
  if (status === "error") {
    return (
      <div className="flex flex-col items-center rounded-xl border border-shop-outline bg-shop-card px-6 py-10 text-center">
        <Icon name="cloud_off" className="text-headline-lg text-shop-muted" />
        <p className="mt-3 text-label-lg font-label text-shop-text">Could not load products</p>
        <p className="mt-1 text-body-md text-shop-text-variant">Please check that the API is running.</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-shop-primary px-6 text-label-lg font-label text-shop-on-primary hover:bg-shop-primary-hover"
        >
          Try again
        </button>
      </div>
    );
  }
  if (status === "success" && itemCount === 0) {
    return (
      <div className="flex flex-col items-center rounded-xl border border-shop-outline bg-shop-card px-6 py-10 text-center">
        <Icon name="search_off" className="text-headline-lg text-shop-muted" />
        <p className="mt-3 text-label-lg font-label text-shop-text">No products found</p>
        <p className="mt-1 text-body-md text-shop-text-variant">Try a different search or category.</p>
      </div>
    );
  }
  return null;
}