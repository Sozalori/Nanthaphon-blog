import { Link } from "react-router-dom";
import { Icon } from "../components/Icon";

export function CartPage({ items, onRemove }) {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <section className="mx-auto flex max-w-340 flex-col items-center px-4 py-20 text-center md:px-8">
        <Icon name="shopping_cart" className="text-headline-lg text-shop-muted" />
        <h1 className="mt-3 font-headline text-headline-lg-mobile text-shop-text md:text-headline-lg">Your cart is empty</h1>
        <p className="mt-2 text-body-md text-shop-text-variant">Add some cards to get started.</p>
        <Link
          to="/singles"
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-shop-primary px-8 text-label-lg font-label text-shop-on-primary hover:bg-shop-primary-hover"
        >
          Browse singles
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-340 px-4 py-8 md:px-8 md:py-10">
      <div className="mb-5 flex items-center gap-3">
        <span className="h-9 w-1 rounded-full bg-shop-primary" />
        <h1 className="font-headline text-headline-lg-mobile text-shop-text md:text-headline-lg">Your Cart</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_360px] lg:items-start">
        <ul className="flex flex-col gap-3">
          {items.map((item) => (
            <li
              key={item.product.code}
              className="flex gap-4 rounded-xl border border-shop-outline bg-shop-card p-3 shadow-sm md:p-4"
            >
              <img
                src={item.product.image}
                alt={item.product.name}
                className="aspect-63/88 w-16 shrink-0 rounded-lg bg-shop-card-low object-contain md:w-20"
              />
              <div className="flex min-w-0 flex-1 flex-col">
                <h2 className="truncate text-label-lg font-label text-shop-text">{item.product.name}</h2>
                <p className="font-mono text-mono-sm text-shop-text-variant">{item.product.code}</p>
                <p className="mt-1 text-body-md text-shop-text-variant">
                  ฿{item.product.price.toLocaleString()} × {item.quantity}
                </p>
                <div className="mt-auto flex items-center justify-between pt-2">
                  <span className="text-title-md font-semibold text-shop-text tabular-nums">
                    ฿{(item.product.price * item.quantity).toLocaleString()}
                  </span>
                  <button
                    type="button"
                    onClick={() => onRemove(item.product.code)}
                    className="inline-flex items-center gap-1 text-label-md font-label text-shop-muted hover:text-shop-hot"
                  >
                    <Icon name="delete" className="text-body-lg" />
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="rounded-xl border border-shop-outline bg-shop-card p-5 shadow-sm lg:sticky lg:top-24">
          <h2 className="font-headline text-title-lg text-shop-text">Order Summary</h2>
          <div className="mt-4 flex flex-col gap-2 text-body-md">
            <div className="flex justify-between">
              <span className="text-shop-text-variant">Items</span>
              <span className="text-shop-text tabular-nums">{itemCount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-shop-text-variant">Subtotal</span>
              <span className="text-shop-text tabular-nums">฿{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-shop-text-variant">Shipping</span>
              <span className="text-shop-muted">Calculated at checkout</span>
            </div>
          </div>
          <div className="mt-4 flex justify-between border-t border-shop-outline pt-4">
            <span className="text-label-lg font-label text-shop-text">Total</span>
            <span className="text-title-lg font-semibold text-shop-text tabular-nums">฿{subtotal.toLocaleString()}</span>
          </div>
          <button
            type="button"
            disabled
            className="mt-5 inline-flex min-h-11 w-full cursor-not-allowed items-center justify-center rounded-full bg-shop-card-high text-label-lg font-label text-shop-muted"
          >
            Checkout (coming soon)
          </button>
          <Link
            to="/singles"
            className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-full border border-shop-outline text-label-lg font-label text-shop-text hover:border-shop-primary hover:text-shop-primary"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </section>
  );
}