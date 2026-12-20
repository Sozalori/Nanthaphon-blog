import { Link } from "react-router-dom";
import { Icon } from "./Icon";

export function PromoBanner({ tag, title, text, buttonText, price, image }) {
  return (
    <section className="mx-auto max-w-340 px-4 py-8 md:px-8 md:py-10">
      <div className="grid items-center gap-6 overflow-hidden rounded-xl bg-shop-promo px-6 py-8 text-white shadow-md md:grid-cols-12 md:px-10">
        <div className="flex flex-col items-start gap-3 md:col-span-5">
          <span className="rounded-full bg-shop-primary px-3 py-1 text-label-md font-label">{tag}</span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg">{title}</h2>
          <p className="text-body-md text-shop-footer-muted">{text}</p>
          <Link
            to="/singles"
            className="mt-1 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-label-lg font-label text-shop-text hover:bg-shop-primary-container"
          >
            {buttonText}
            <Icon name="arrow_forward" className="text-body-lg" />
          </Link>
        </div>
        <div className="flex justify-center md:col-span-4">
          <img src={image} alt="" className="aspect-63/88 h-40 rotate-3 rounded-lg object-cover shadow-lg md:h-48" />
        </div>
        <div className="flex flex-col gap-2 md:col-span-3 md:items-end md:text-right">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-shop-gold px-3 py-1 text-label-md font-label text-shop-text">
            <Icon name="schedule" className="text-body-md" />
            Limited Stock
          </span>
          <span className="text-body-md text-shop-footer-muted">Only</span>
          <span className="font-display text-headline-lg-mobile tabular-nums md:text-headline-lg">{price}</span>
        </div>
      </div>
    </section>
  );
}