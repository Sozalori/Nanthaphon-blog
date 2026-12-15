// props: title, text, buttonText, slides (array ของ { id, game, images })
export function HeroSection({ title, text, buttonText, slides }) {
  // ท่าทางของการ์ดแต่ละใบ: ซ้ายเอียงซ้าย / กลางตรงและอยู่บนสุด / ขวาเอียงขวา
  const fan = [
    "-rotate-12 translate-y-3",
    "z-10 -translate-y-2",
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

        {/* ทุกเกมวางซ้อนในช่องเดียวกัน แล้วสลับกันเฟดเข้า-ออก เอาเมาส์ชี้เพื่อหยุดสลับ */}
        <div className="group grid">
          {slides.map((slide, slideIndex) => (
            <div
              key={slide.id}
              className={`relative col-start-1 row-start-1 px-2 pt-16 pb-8 group-hover:[animation-play-state:paused] md:pt-20 ${
                slideIndex === 0
                  ? "animate-[hero-fade_12s_ease-in-out_infinite] motion-reduce:animate-none"
                  : "animate-[hero-fade_12s_ease-in-out_-6s_infinite] motion-reduce:hidden"
              }`}
            >
              <div aria-hidden="true" className="absolute inset-x-6 inset-y-10 rounded-full bg-shop-primary-container blur-3xl" />
              <div className="relative flex items-center justify-center">
                {slide.images.map((image, index) => (
                  <div
                    key={index}
                    className={`transform-gpu aspect-63/88 w-32 shrink-0 origin-bottom overflow-hidden rounded-lg border bg-shop-card shadow-lg transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:z-20 hover:-translate-y-6 hover:rotate-0 hover:scale-110 hover:shadow-2xl motion-reduce:transition-none sm:w-40 md:w-36 lg:w-44 xl:w-56 2xl:w-60 ${fan[index]} ${
                      index === 0 ? "" : "-ml-10 2xl:-ml-16"
                    } ${index === 1 ? "border-2 border-shop-gold" : "border-shop-outline"}`}
                  >
                    <img src={image} alt={`${slide.game} card preview`} className="h-full w-full object-cover" />
                  </div>
                ))}
              </div>
              <p className="relative mt-8 text-center font-display text-title-lg text-shop-text">{slide.game}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}