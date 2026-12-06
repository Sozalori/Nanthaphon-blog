import { ProductCard } from "./ProductCard";

// props: title, subtitle, products (array)
export function ProductGrid({ title, subtitle, products }) {
  return (
    <section id="fresh-listings" className="mx-auto max-w-340 px-4 py-10 md:px-8 md:py-12">
      <div className="mb-8">
        <h2 className="font-display text-headline-lg-mobile text-shop-text md:text-headline-lg">{title}</h2>
        <p className="mt-1 text-body-md text-shop-text-variant">{subtitle}</p>
      </div>
      <div className="grid grid-cols-2 items-stretch gap-3 md:grid-cols-4 md:gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}