import { HeroSection } from "../components/HeroSection";
import { CategoryChips } from "../components/CategoryChips";
import { ProductGrid } from "../components/ProductGrid";
import { WhySection } from "../components/WhySection";
import { shopInfo, categories, heroImages, products, features } from "../data/shop";

export function HomePage() {
  return (
    <>
      <HeroSection title={shopInfo.heroTitle} text={shopInfo.heroText} buttonText="Browse singles" images={heroImages} />
      <CategoryChips categories={categories} />
      <ProductGrid title="Fresh listings" subtitle="[Recent additions to the binder and sealed shelf.]" products={products} />
      <WhySection features={features} />
    </>
  );
}