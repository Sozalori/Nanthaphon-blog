import { ProductCard } from "./ProductCard";

export function ProductGrid({ products, variant = "single", onAddToCart }) {
  return (
    <div className="grid grid-cols-2 items-stretch gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} variant={variant} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}