import { GameCard } from "./GameCard";

// props: title, subtitle, games (array ของ { id, name, image, href })
export function GameSection({ title, subtitle, games }) {
  return (
    <section id="shop-by-game" className="mx-auto max-w-340 px-4 py-10 md:px-8 md:py-12">
      <div className="mb-8">
        <h2 className="font-display text-headline-lg-mobile text-shop-text md:text-headline-lg">{title}</h2>
        <p className="mt-1 text-body-md text-shop-text-variant">{subtitle}</p>
      </div>
      <div className="grid grid-cols-2 items-stretch gap-3 md:grid-cols-4 md:gap-6">
        {games.map((game) => (
          <GameCard key={game.id} name={game.name} image={game.image} href={game.href} />
        ))}
      </div>
    </section>
  );
}