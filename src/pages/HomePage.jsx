import { HeroSection } from "../components/HeroSection";
import { ProductCarousel } from "../components/ProductCarousel";
import { RecentSingles } from "../components/RecentSingles";
import { WhySection } from "../components/WhySection";
import { useProducts } from "../hooks/useProducts";
import { shopInfo, categories, heroSlides, features } from "../data/shop";

export function HomePage({ search, onAddToCart }) {
  const bestSellers = useProducts("singles", { limit: 6 });
  const boosters = useProducts("boosters", { limit: 6 });

  return (
    <>
      <HeroSection title={shopInfo.heroTitle} text={shopInfo.heroText} buttonText="Browse singles" slides={heroSlides} />
      <ProductCarousel
        title="Best Sellers — Singles"
        subtitle="[Our most popular cards this week.]"
        variant="single"
        products={bestSellers.items}
        status={bestSellers.status}
        onRetry={bestSellers.retry}
        onAddToCart={onAddToCart}
      />
      <ProductCarousel
        title="Booster Boxes"
        subtitle="[Get your favorite booster boxes today.]"
        variant="box"
        products={boosters.items}
        status={boosters.status}
        onRetry={boosters.retry}
        onAddToCart={onAddToCart}
      />
      <RecentSingles categories={categories} search={search} onAddToCart={onAddToCart} />
      <WhySection features={features} />
    </>
  );
}