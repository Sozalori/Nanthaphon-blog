import { Icon } from "./Icon";

// props: name (ชื่อเกม), image (รูป), href (ลิงก์ไปหน้าของเกมนั้น)
export function GameCard({ name, image, href }) {
  return (
    <a
      href={href}
      className="group flex flex-col rounded-xl border border-shop-outline bg-shop-card p-3 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-shop-outline-variant hover:shadow-md md:p-4"
    >
      <div className="flex aspect-4/3 w-full items-center justify-center overflow-hidden rounded-lg bg-shop-card-low p-4">
        <img src={image} alt={name} className="h-full w-full object-contain" />
      </div>
      <h3 className="mt-3 text-title-md font-semibold text-shop-text">{name}</h3>
      <span className="mt-1 inline-flex items-center gap-1 text-label-lg font-label text-shop-on-primary-container">
        <span>View cards</span>
        <Icon name="arrow_forward" className="text-body-lg" />
      </span>
    </a>
  );
}