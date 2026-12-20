import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-340 flex-col items-center px-4 py-20 text-center md:px-8">
      <p className="font-display text-headline-lg text-shop-primary">404</p>
      <h1 className="mt-2 font-headline text-headline-lg-mobile text-shop-text md:text-headline-lg">Page not found</h1>
      <p className="mt-2 text-body-md text-shop-text-variant">The page you are looking for does not exist.</p>
      <Link
        to="/"
        className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-shop-primary px-8 text-label-lg font-label text-shop-on-primary hover:bg-shop-primary-hover"
      >
        Back to home
      </Link>
    </section>
  );
}