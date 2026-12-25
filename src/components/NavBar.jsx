import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Icon } from "./Icon";
import { AuthButtons } from "./AuthButtons";

function CartLink({ cartCount, className }) {
  return (
    <Link
      to="/cart"
      className={`min-h-11 items-center gap-2 rounded-full border border-shop-outline bg-shop-card px-4 text-label-lg font-label text-shop-text hover:border-shop-primary ${className}`}
    >
      <Icon name="shopping_cart" className="text-body-lg" />
      <span>Cart</span>
      <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-shop-primary px-1.5 text-label-md font-label text-shop-on-primary tabular-nums">
        {cartCount}
      </span>
    </Link>
  );
}

export function NavBar({ shopName, links, cartCount, currentUser, onLogout }) {
  const [text, setText] = useState("");
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    const keyword = text.trim();
    navigate(keyword ? `/singles?search=${encodeURIComponent(keyword)}` : "/singles");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-shop-outline bg-shop-card">
      <div className="mx-auto flex max-w-340 flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:gap-6 md:px-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex min-h-11 items-center gap-2.5 font-display text-title-lg text-shop-text">
            <span className="flex size-8 items-center justify-center rounded-lg bg-shop-primary text-shop-on-primary shadow-sm">
              <Icon name="diamond" className="text-body-lg" />
            </span>
            <span>{shopName}</span>
          </Link>
          <CartLink cartCount={cartCount} className="inline-flex md:hidden" />
        </div>

        <form role="search" onSubmit={handleSubmit} className="md:w-full md:max-w-lg">
          <label className="relative flex w-full items-center">
            <span className="sr-only">Search for cards, series, or keywords</span>
            <Icon name="search" className="pointer-events-none absolute left-3.5 text-body-lg text-shop-muted" />
            <input
              type="search"
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder="Search for cards, series, or keywords..."
              className="min-h-11 w-full rounded-full border border-shop-outline bg-shop-surface pr-4 pl-10 text-body-md text-shop-text placeholder:text-shop-muted focus:border-shop-primary focus:ring-1 focus:ring-shop-primary focus:outline-none"
            />
          </label>
        </form>

        <nav aria-label="Main navigation" className="flex items-center gap-6 overflow-x-auto md:ml-auto">
          {links.map((link) => (
            <NavLink
              key={link}
              to={`/${link.toLowerCase()}`}
              className={({ isActive }) =>
                `inline-flex shrink-0 items-center border-b-2 pb-1 text-label-lg font-label ${
                  isActive
                    ? "border-shop-primary text-shop-primary"
                    : "border-transparent text-shop-text-variant hover:text-shop-primary"
                }`
              }
            >
              {link}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <CartLink cartCount={cartCount} className="hidden md:inline-flex" />
          <AuthButtons currentUser={currentUser} onLogout={onLogout} />
        </div>
      </div>
    </header>
  );
}