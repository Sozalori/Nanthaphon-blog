import { Icon } from "./Icon";

export function Footer({ shopName, tagline, columns, socials }) {
  return (
    <footer className="mt-auto bg-shop-footer text-shop-on-footer">
      <div className="mx-auto max-w-340 px-4 py-10 md:px-8">
        <div className="grid gap-8 border-b border-white/10 pb-8 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <p className="flex items-center gap-2.5 font-display text-title-lg">
              <span className="flex size-8 items-center justify-center rounded-lg bg-shop-primary text-shop-on-primary">
                <Icon name="diamond" className="text-body-lg" />
              </span>
              {shopName}
            </p>
            <p className="mt-2 text-body-md text-shop-footer-muted">{tagline}</p>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-label-lg font-label">{column.title}</h3>
              <ul className="mt-3 flex flex-col gap-2">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-body-md text-shop-footer-muted hover:text-shop-on-footer">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="text-label-lg font-label">Follow Us</h3>
            <div className="mt-3 flex items-center gap-3">
              {socials.map((social) => (
                <a key={social.name} href="#" aria-label={social.name} className="text-shop-footer-muted hover:text-shop-on-footer">
                  <Icon name={social.icon} className="text-headline-md" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between pt-6">
          <p className="text-label-md text-shop-footer-muted">© 2026 {shopName}. All rights reserved.</p>
          <a
            href="#"
            aria-label="Scroll to top"
            className="inline-flex size-9 items-center justify-center rounded-full bg-white/10 hover:bg-shop-primary"
          >
            <Icon name="arrow_upward" className="text-body-lg" />
          </a>
        </div>
      </div>
    </footer>
  );
}