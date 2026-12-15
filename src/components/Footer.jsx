// props: shopName, links (array ของข้อความ)
export function Footer({ shopName, links }) {
  return (
    <footer className="mt-auto border-t border-shop-outline bg-shop-card py-8">
      <div className="mx-auto flex max-w-340 flex-col gap-4 px-4 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-2">
          <span className="inline-block size-2.5 rounded-full bg-shop-primary" />
          <span className="text-label-lg font-label text-shop-text">{shopName}</span>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          {links.map((link) => (
            <a key={link} href="#home" className="text-label-md font-label text-shop-text-variant hover:text-shop-text">
              {link}
            </a>
          ))}
          <a href="#cart" className="text-label-md font-label text-shop-text-variant hover:text-shop-text">
            Cart
          </a>
        </div>
      </div>
    </footer>
  );
}