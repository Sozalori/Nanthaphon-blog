import { Icon } from "./Icon";

export function NavBar({ shopName, links, cartCount, search, onSearchChange }) {
  return (
    <header className="sticky top-0 z-30 border-b border-shop-outline bg-shop-card">
      <div className="mx-auto flex max-w-340 flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:gap-6 md:px-8">
        <div className="flex items-center justify-between">
          <a href="#home" className="flex min-h-11 items-center gap-2 font-display text-headline-md text-shop-text">
            <span className="inline-block size-3 rounded-full bg-shop-primary" />
            <span>{shopName}</span>
          </a>
          <a
            href="#cart"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-shop-outline bg-shop-card-high px-3 text-label-lg font-label text-shop-text hover:border-shop-primary md:hidden"
          >
            <Icon name="shopping_bag" className="text-body-lg" />
            <span>Cart</span>
            <span className="inline-flex size-5 items-center justify-center rounded-full bg-shop-primary-container text-label-md font-label text-shop-on-primary-container">
              {cartCount}
            </span>
          </a>
        </div>

        <form role="search" onSubmit={(event) => event.preventDefault()} className="md:ml-4 md:w-80">
          <label className="relative flex w-full items-center">
            <span className="sr-only">Search cards or sets</span>
            <Icon name="search" className="pointer-events-none absolute left-3.5 text-body-lg text-shop-muted" />
            <input
              type="search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search [Card name], [Set name]"
              className="min-h-11 w-full rounded-xl border border-shop-outline bg-shop-card-high pr-4 pl-10 text-body-md text-shop-text placeholder:text-shop-muted focus:border-shop-primary focus:ring-1 focus:ring-shop-primary focus:outline-none"
            />
          </label>
        </form>

        <nav aria-label="Main navigation" className="flex items-center gap-4 overflow-x-auto md:ml-auto md:gap-2">
          {links.map((link, index) => (
            <a
              key={link}
              href="#fresh-listings"
              className={`flex shrink-0 items-center text-label-md font-label md:min-h-11 md:px-3 md:text-label-lg ${
                index === 0 ? "text-shop-on-primary-container" : "text-shop-text-variant hover:text-shop-text"
              }`}
            >
              {link}
            </a>
          ))}
          <a
            href="#cart"
            className="ml-2 hidden min-h-11 items-center gap-2 rounded-xl border border-shop-outline bg-shop-card-high px-4 text-label-lg font-label text-shop-text hover:border-shop-primary md:inline-flex"
          >
            <Icon name="shopping_bag" className="text-body-lg" />
            <span>Cart</span>
            <span className="inline-flex size-5 items-center justify-center rounded-full bg-shop-primary-container text-label-md font-label text-shop-on-primary-container">
              {cartCount}
            </span>
          </a>
        </nav>
      </div>
    </header>
  );
}