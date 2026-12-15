// props: title, text, buttonText, images (array ของรูป 3 รูป)
export function HeroSection({ title, text, buttonText, images }) {
  // ท่าทางของการ์ดแต่ละใบ: ซ้ายเอียงซ้าย / กลางตรงและอยู่บนสุด / ขวาเอียงขวา
  const fan = [
    "-rotate-12 translate-y-3",
    "z-10 -translate-y-2 md:scale-110",
    "rotate-12 translate-y-3",
  ];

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

        <div className="relative py-8 md:py-12">
          <div aria-hidden="true" className="absolute inset-x-4 inset-y-6 rounded-full bg-shop-primary-container blur-3xl" />
          <div className="relative flex items-center justify-center">
            {images.map((image, index) => (
              <div
                key={index}
                className={`aspect-63/88 w-28 shrink-0 origin-bottom overflow-hidden rounded-[10px] border bg-shop-card shadow-lg sm:w-36 md:w-44 lg:w-52 ${fan[index]} ${
                  index === 0 ? "" : "-ml-10 md:-ml-14"
                } ${index === 1 ? "border-2 border-shop-gold" : "border-shop-outline"}`}
              >
                <img src={image} alt="[Card name] preview" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}