import { HeroSection } from "../components/HeroSection";
import { GameSection } from "../components/GameSection";
import { CategoryChips } from "../components/CategoryChips";
import { ProductGrid } from "../components/ProductGrid";
import { WhySection } from "../components/WhySection";
import { shopInfo, categories, heroImages, games, products, features } from "../data/shop";

export function HomePage() {
  return (
    <>
      <HeroSection title={shopInfo.heroTitle} text={shopInfo.heroText} buttonText="Browse singles" images={heroImages} />
      <GameSection title="Shop by game" subtitle="[Pick a game to see its singles.]" games={games} />
      <CategoryChips categories={categories} />
      <ProductGrid title="Fresh listings" subtitle="[Recent additions to the binder.]" products={products} />
      <WhySection features={features} />
    </>
  );
}