import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Icon } from "./Icon";

const games = [
  { name: "Battle Spirits", slug: "battle-spirits", icon: "local_fire_department", logo: "" },
  { name: "Cardfight Vanguard", slug: "vanguard", icon: "shield", logo: "" },
  { name: "One Piece", slug: "one-piece", icon: "explore", logo: "" },
  { name: "Disney Lorcana", slug: "lorcana", icon: "auto_awesome", logo: "" },
  { name: "Riftbound", slug: "riftbound", icon: "bolt", logo: "" },
];

function GameMenu({ game, onClose, className }) {
  const slug = encodeURIComponent(game.slug);
  const links = [
    { label: "All singles", to: `/singles?game=${slug}` },
    { label: "Booster boxes", to: `/boxes?game=${slug}` },
    { label: "New arrivals", to: `/singles?game=${slug}&sort=newest` },
    { label: "Under 100 baht", to: `/singles?game=${slug}&category=${encodeURIComponent("Under ฿100")}` },
  ];

  return (
    <div className={`border border-shop-outline bg-shop-card p-3 shadow-lg ${className}`}>
      {links.map((link) => (
        <Link
          key={link.label}
          to={link.to}
          onClick={onClose}
          className="flex min-h-11 items-center rounded-lg px-3 text-label-lg font-label text-shop-text hover:bg-shop-primary-container"
        >
          {link.label}
        </Link>
      ))}
      <div className="my-2 border-t border-shop-outline" />
      <Link
        to={`/singles?game=${slug}`}
        onClick={onClose}
        className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-shop-primary text-label-lg font-label text-shop-on-primary hover:bg-shop-primary-hover"
      >
        Shop {game.name}
        <Icon name="arrow_forward" className="text-[15px]" />
      </Link>
    </div>
  );
}

export function GameBar() {
  const [params] = useSearchParams();
  const current = params.get("game");
  const [open, setOpen] = useState(null);
  const openGame = games.find((game) => game.slug === open);

  function close() {
    setOpen(null);
  }

  return (
    <div className="relative z-30 bg-shop-footer">
      {open && (
        <button type="button" aria-label="Close menu" onClick={close} className="fixed inset-0 z-10 cursor-default" />
      )}
      <nav className="relative z-20 mx-auto flex h-14 w-full max-w-7xl items-center gap-2 overflow-x-auto px-4 md:overflow-visible">
        {games.map((game) => {
          const isOpen = open === game.slug;
          const active = isOpen || current === game.slug;

          return (
            <div key={game.slug} className="relative shrink-0">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : game.slug)}
                aria-expanded={isOpen}
                className={`flex h-14 items-center gap-2 border-b-2 px-3 text-label-lg font-label text-shop-on-footer transition-opacity hover:opacity-100 ${
                  active ? "border-shop-gold opacity-100" : "border-transparent opacity-70"
                }`}
              >
                <span
                  className={`flex size-6 items-center justify-center rounded-md bg-white/10 ${active ? "text-shop-gold" : ""}`}
                >
                  {game.logo ? (
                    <img src={game.logo} alt="" className="size-5 object-contain" />
                  ) : (
                    <Icon name={game.icon} className="text-[15px]" />
                  )}
                </span>
                {game.name}
                <Icon name={isOpen ? "expand_less" : "expand_more"} className="text-[16px]" />
              </button>
              {isOpen && (
                <GameMenu
                  game={game}
                  onClose={close}
                  className="absolute top-full left-0 z-30 mt-2 hidden w-64 rounded-xl md:block"
                />
              )}
            </div>
          );
        })}
      </nav>
      {openGame && <GameMenu game={openGame} onClose={close} className="relative z-20 border-x-0 md:hidden" />}
    </div>
  );
}