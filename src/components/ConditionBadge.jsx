// รับ prop: condition ("NM" | "LP" | "MP")
// ตอนนี้ร้านขายแต่สภาพใหม่ (NM) แต่เก็บ LP กับ MP ไว้เผื่อวันหลัง
const styles = {
  NM: "bg-shop-success-container text-shop-on-success-container",
  LP: "bg-shop-warning-container text-shop-on-warning-container",
  MP: "bg-shop-warning-container text-shop-on-warning-container",
};

export function ConditionBadge({ condition }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-label-md font-label ${styles[condition]}`}>
      {condition}
    </span>
  );
}