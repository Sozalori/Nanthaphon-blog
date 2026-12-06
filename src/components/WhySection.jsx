import { FeatureCard } from "./FeatureCard";

// props: features (array ของ { icon, title, text })
export function WhySection({ features }) {
  return (
    <section id="why-buy-here" className="mx-auto max-w-340 px-4 py-10 md:px-8 md:py-12">
      <h2 className="mb-6 font-display text-headline-lg-mobile text-shop-text md:text-headline-lg">Why buy here</h2>
      <div className="grid items-stretch gap-4 md:grid-cols-3 md:gap-6">
        {features.map((feature) => (
          <FeatureCard key={feature.title} icon={feature.icon} title={feature.title} text={feature.text} />
        ))}
      </div>
    </section>
  );
}