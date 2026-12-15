import { Icon } from "./Icon";

// props: icon, title, text
export function FeatureCard({ icon, title, text }) {
  return (
    <article className="rounded-xl border border-shop-outline bg-shop-card p-6 shadow-sm">
      <Icon name={icon} className="mb-3 text-headline-md text-shop-primary" />
      <h3 className="text-title-md font-semibold text-shop-text">{title}</h3>
      <p className="mt-2 text-body-md text-shop-text-variant">{text}</p>
    </article>
  );
}