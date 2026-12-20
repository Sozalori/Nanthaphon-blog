import { CartList } from "../components/CartList";

export function CartPage({ items }) {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return <CartList items={items} itemCount={itemCount} subtotal={subtotal} />;
}