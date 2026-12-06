import { ProductDetail } from "../components/ProductDetail";
import { products } from "../data/shop";

export function ProductPage() {
  return <ProductDetail product={products[0]} />;
}