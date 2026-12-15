import { CartItem } from "./CartItem";
import { OrderSummary } from "./OrderSummary";

// props: items (array ของ { product, quantity }), itemCount, subtotal
export function CartList({ items, itemCount, subtotal }) {
  return (
    <div className="mx-auto max-w-280 px-4 py-8 md:px-8 md:py-12">
      <div className="mb-8 flex items-baseline justify-between">
        <h1 className="font-display text-headline-lg-mobile text-shop-text md:text-headline-lg">Your cart</h1>
        <a href="#home" className="text-label-lg font-label text-shop-on-primary-container hover:underline">
          Continue shopping
        </a>
      </div>

      <div className="grid items-start gap-8 md:grid-cols-[1fr_360px]">
        <div className="flex flex-col gap-4">
          {items.map((item) => (
            <CartItem key={item.product.id} product={item.product} quantity={item.quantity} />
          ))}
        </div>
        <OrderSummary itemCount={itemCount} subtotal={subtotal} />
      </div>
    </div>
  );
}