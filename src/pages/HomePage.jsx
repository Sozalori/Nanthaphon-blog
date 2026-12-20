import { HeroSection } from "../components/HeroSection";
import { ProductCarousel } from "../components/ProductCarousel";
import { PromoBanner } from "../components/PromoBanner";
import { RecentSingles } from "../components/RecentSingles";
import { WhySection } from "../components/WhySection";
import { useProducts } from "../hooks/useProducts";
import { shopInfo, categories, heroSlides, features, promo } from "../data/shop";

export function HomePage({ search, onAddToCart }) {
  const bestSellers = useProducts("singles", { limit: 6 });
  const boosters = useProducts("boosters", { limit: 6 });

  return (
    <>
      <div className="border-b border-shop-outline bg-linear-to-r from-shop-card-low via-shop-primary-container to-shop-secondary-container">
        <HeroSection title={shopInfo.heroTitle} text={shopInfo.heroText} buttonText="Browse singles" slides={heroSlides} />
      </div>
      <ProductCarousel
        id="best-sellers"
        title="Best Sellers — Singles"
        subtitle="Our most popular cards this week!"
        variant="single"
        products={bestSellers.items}
        status={bestSellers.status}
        onRetry={bestSellers.retry}
        onAddToCart={onAddToCart}
        viewAllHref="#fresh-listings"
      />
      <ProductCarousel
        id="boxes"
        title="Booster Boxes"
        subtitle="Get your favorite booster boxes today!"
        variant="box"
        products={boosters.items}
        status={boosters.status}
        onRetry={boosters.retry}
        onAddToCart={onAddToCart}
        viewAllHref="#boxes"
      />
      <PromoBanner
        tag={promo.tag}
        title={promo.title}
        text={promo.text}
        buttonText={promo.buttonText}
        price={promo.price}
        image={promo.image}
      />
      <RecentSingles categories={categories} search={search} onAddToCart={onAddToCart} />
      <WhySection features={features} />
    </>
  );
}