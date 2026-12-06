// props: itemCount, subtotal
export function OrderSummary({ itemCount, subtotal }) {
    return (
      <aside className="rounded-xl border border-shop-outline bg-shop-card p-6 shadow-sm">
        <h2 className="font-display text-headline-md text-shop-text">Order summary</h2>
        <div className="mt-5 flex flex-col gap-3 border-b border-shop-outline pb-5">
          <div className="flex items-center justify-between">
            <span className="text-body-md text-shop-text-variant">Items ({itemCount})</span>
            <span className="text-title-md font-semibold text-shop-text tabular-nums">฿{subtotal}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-body-md text-shop-text-variant">Shipping</span>
            <span className="text-body-md text-shop-muted">[Calculated next]</span>
          </div>
        </div>
        <div className="mt-5 flex items-baseline justify-between">
          <span className="text-title-md font-semibold text-shop-text">Subtotal</span>
          <span className="font-display text-headline-lg text-shop-text tabular-nums">฿{subtotal}</span>
        </div>
        <button
          type="button"
          className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-shop-primary px-6 text-label-lg font-label text-shop-on-primary shadow-sm transition-colors hover:bg-shop-primary-hover"
        >
          Checkout
        </button>
      </aside>
    );
  }