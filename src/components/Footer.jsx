export function Footer({ shopName, tagline, columns }) {
  return (
    <footer className="mt-auto bg-shop-text text-shop-card">
      <div className="mx-auto grid max-w-340 gap-8 px-4 py-12 md:grid-cols-[1.5fr_1fr_1fr_1fr] md:px-8">
        <div>
          <p className="flex items-center gap-2 font-display text-headline-md">
            <span className="inline-block size-3 rounded-full bg-shop-primary" />
            {shopName}
          </p>
          <p className="mt-2 text-body-md text-shop-outline-variant">{tagline}</p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h3 className="text-label-lg font-label">{column.title}</h3>
            <ul className="mt-3 flex flex-col gap-2">
              {column.links.map((link) => (
                <li key={link}>
                  <a href="#home" className="text-body-md text-shop-outline-variant hover:text-shop-card">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-label-md text-shop-outline-variant md:px-8">
        © {shopName}. All rights reserved.
      </div>
    </footer>
  );
}