export const orderStatuses = [
    { value: "pending", label: "Pending payment" },
    { value: "paid", label: "Paid" },
    { value: "shipped", label: "Shipped" },
  ];
  
  const badgeClass = {
    pending: "bg-yellow-100 text-yellow-800",
    paid: "bg-shop-primary-container text-shop-on-primary-container",
    shipped: "bg-shop-success-container text-green-800",
  };
  
  export function OrderStatusBadge({ status }) {
    const found = orderStatuses.find((item) => item.value === status);
    return (
      <span className={`inline-flex items-center rounded-full px-3 py-1 text-label-md font-label ${badgeClass[status]}`}>
        {found ? found.label : status}
      </span>
    );
  }