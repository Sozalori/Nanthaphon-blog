export function ProductStatus({ status, itemCount, onRetry }) {
    if (status === "loading" && itemCount === 0) {
      return <p className="py-10 text-center text-body-md text-shop-text-variant">Loading products...</p>;
    }
    if (status === "error") {
      return (
        <div className="py-10 text-center">
          <p className="text-body-md text-shop-text-variant">Could not load products. Please check that the API is running.</p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-shop-primary px-6 text-label-lg font-label text-shop-on-primary hover:bg-shop-primary-hover"
          >
            Try again
          </button>
        </div>
      );
    }
    if (status === "success" && itemCount === 0) {
      return <p className="py-10 text-center text-body-md text-shop-text-variant">No products found.</p>;
    }
    return null;
  }