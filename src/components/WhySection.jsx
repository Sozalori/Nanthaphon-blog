import { Icon } from "./Icon";

export function WhySection({ features }) {
  return (
    <section className="mx-auto max-w-340 px-4 py-8 md:px-8 md:py-10">
      <div className="mb-5 flex items-center gap-3">
        <span className="h-7 w-1 rounded-full bg-shop-primary" />
        <h2 className="font-headline text-headline-lg-mobile text-shop-text md:text-headline-lg">Why buy here</h2>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="flex items-center gap-3.5 rounded-xl border border-shop-outline bg-shop-card p-4 shadow-sm"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-shop-primary-container text-shop-primary">
              <Icon name={feature.icon} className="text-headline-md" />
            </span>
            <div>
              <h3 className="text-label-lg font-label text-shop-text">{feature.title}</h3>
              <p className="text-label-md text-shop-text-variant">{feature.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}