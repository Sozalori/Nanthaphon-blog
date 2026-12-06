// รับ props: rarity (ข้อความ), rare (true = ป้ายสีทอง)
export function RarityBadge({ rarity, rare }) {
    const style = rare
      ? "border border-shop-gold bg-shop-gold-container text-shop-on-gold-container"
      : "bg-shop-primary-container text-shop-on-primary-container";
  
    return (
      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-label-md font-label ${style}`}>
        {rarity}
      </span>
    );
  }