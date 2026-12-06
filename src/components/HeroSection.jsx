// props: title, text, buttonText, images (array ของรูป 3 รูป)
export function HeroSection({ title, text, buttonText, images }) {
  const tilts = ["-rotate-6", "-translate-y-2", "rotate-6"];

  return (
    <section className="mx-auto max-w-340 px-4 py-10 md:px-8 md:py-16">
      <div className="grid items-center gap-10 md:grid-cols-[1.05fr_0.95fr] md:gap-12">
        <div className="max-w-xl">
          <h1 className="font-display text-display-lg-mobile text-shop-text md:text-display-lg">{title}</h1>
          <p className="mt-5 max-w-prose text-body-lg text-shop-text-variant">{text}</p>
          <a
            href="#fresh-listings"
            className="mt-8 inline-flex min-h-11 items-center justify-center rounded-xl bg-shop-primary px-6 text-label-lg font-label text-shop-on-primary shadow-sm transition-colors hover:bg-shop-primary-hover"
          >
            {buttonText}
          </a>
        </div>

        <div className="rounded-xl border border-shop-outline bg-shop-card p-6 shadow-sm md:p-10">
          <div className="grid grid-cols-3 items-center gap-3 py-4 md:gap-5">
            {images.map((image, index) => (
              <div
                key={index}
                className={`aspect-63/88 overflow-hidden rounded-lg border bg-shop-card-low p-1.5 shadow-sm md:p-2 ${tilts[index]} ${
                  index === 1 ? "border-shop-gold" : "border-shop-outline"
                }`}
              >
                <img src={image} alt="[Card name] preview" className="h-full w-full rounded-lg object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}