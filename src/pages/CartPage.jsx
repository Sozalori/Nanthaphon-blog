import { CartList } from "../components/CartList";
import { cartItems, cartSummary } from "../data/shop";

export function CartPage() {
  return <CartList items={cartItems} itemCount={cartSummary.itemCount} subtotal={cartSummary.subtotal} />;
}