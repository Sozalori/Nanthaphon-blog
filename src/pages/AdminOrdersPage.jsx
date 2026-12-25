import { useEffect, useRef, useState } from "react";
import { Banner } from "../components/Banner";
import { Icon } from "../components/Icon";
import { OrderStatusBadge, orderStatuses } from "../components/OrderStatusBadge";
import { fetchAllOrders, updateOrderStatus } from "../api/orders";
import { baht, formatDate } from "../utils/format";

const inputClass =
  "h-11 rounded-full border border-shop-outline bg-white px-4 text-sm text-shop-text outline-none focus:border-shop-primary";

export function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState("loading");
  const [reload, setReload] = useState(0);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [newStatus, setNewStatus] = useState("pending");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const detailRef = useRef(null);

  useEffect(() => {
    let ignore = false;
    setStatus("loading");
    fetchAllOrders()
      .then((data) => {
        if (!ignore) {
          setOrders(data);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (!ignore) {
          setStatus("error");
        }
      });
    return () => {
      ignore = true;
    };
  }, [reload]);

  useEffect(() => {
    if (selectedId && detailRef.current) {
      detailRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [selectedId]);

  const selected = orders.find((order) => order.id === selectedId);
  const keyword = search.trim().toLowerCase();
  const visible = orders.filter(
    (order) =>
      (!statusFilter || order.status === statusFilter) &&
      (!keyword ||
        order.orderNumber.toLowerCase().includes(keyword) ||
        order.customer.name.toLowerCase().includes(keyword))
  );

  function selectOrder(order) {
    setSelectedId(order.id);
    setNewStatus(order.status);
    setMessage("");
    setError("");
  }

  async function handleUpdate() {
    setSaving(true);
    setMessage("");
    setError("");
    try {
      await updateOrderStatus(selected.id, newStatus);
      setOrders(orders.map((order) => (order.id === selected.id ? { ...order, status: newStatus } : order)));
      setMessage("Order status updated");
    } catch (err) {
      setError("Could not update the status. Please try again.");
    }
    setSaving(false);
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold text-shop-text">Orders</h1>

      <div className="flex flex-col gap-3 rounded-xl border border-shop-outline bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Icon
            name="search"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xl text-shop-muted"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search order number or customer..."
            className={`${inputClass} w-full pl-10`}
          />
        </div>
        <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className={inputClass}>
          <option value="">Status: All</option>
          {orderStatuses.map((step) => (
            <option key={step.value} value={step.value}>
              {step.label}
            </option>
          ))}
        </select>
      </div>

      {status === "loading" && (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-14 animate-pulse rounded-xl bg-shop-card-high" />
          ))}
        </div>
      )}

      {status === "error" && (
        <div className="rounded-xl border border-red-300 bg-white p-6 text-center">
          <p className="text-sm text-shop-text">Could not load orders. Is the API running?</p>
          <button
            type="button"
            onClick={() => setReload(reload + 1)}
            className="mt-3 rounded-full border border-shop-outline px-4 py-2 text-sm font-semibold hover:bg-shop-card-low"
          >
            Try again
          </button>
        </div>
      )}

      {status === "ready" && visible.length === 0 && (
        <div className="rounded-xl border border-dashed border-shop-outline bg-white p-10 text-center">
          <Icon name="receipt_long" className="text-4xl text-shop-muted" />
          <p className="mt-2 font-semibold text-shop-text">{orders.length === 0 ? "No orders yet" : "No orders match your search"}</p>
        </div>
      )}

      {status === "ready" && visible.length > 0 && (
        <>
          <div className="hidden overflow-hidden rounded-xl border border-shop-outline bg-white md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-shop-card-low text-xs text-shop-text-variant">
                <tr>
                  <th className="px-5 py-3 font-semibold">Order number</th>
                  <th className="px-5 py-3 font-semibold">Customer</th>
                  <th className="px-5 py-3 font-semibold">Date</th>
                  <th className="px-5 py-3 font-semibold">Total</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((order) => (
                  <tr key={order.id} className="border-t border-shop-outline">
                    <td className="px-5 py-4 font-mono text-shop-primary">{order.orderNumber}</td>
                    <td className="px-5 py-4 font-semibold text-shop-text">{order.customer.name}</td>
                    <td className="px-5 py-4 text-shop-text-variant">{formatDate(order.createdAt)}</td>
                    <td className="px-5 py-4 font-semibold text-shop-text">{baht(order.total)}</td>
                    <td className="px-5 py-4">
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => selectOrder(order)}
                        className="font-semibold text-shop-primary hover:underline"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-3 md:hidden">
            {visible.map((order) => (
              <button
                key={order.id}
                type="button"
                onClick={() => selectOrder(order)}
                className="flex w-full flex-col gap-2 rounded-xl border border-shop-outline bg-white p-4 text-left"
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="font-mono text-sm text-shop-primary">{order.orderNumber}</span>
                  <OrderStatusBadge status={order.status} />
                </span>
                <span className="text-sm font-semibold text-shop-text">{order.customer.name}</span>
                <span className="flex items-center justify-between text-sm text-shop-text-variant">
                  <span>{formatDate(order.createdAt)}</span>
                  <span className="font-semibold text-shop-text">{baht(order.total)}</span>
                </span>
              </button>
            ))}
          </div>
        </>
      )}

      {selected && (
        <div ref={detailRef} className="rounded-xl border border-shop-outline bg-white p-5 md:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-bold text-shop-text">Order {selected.orderNumber}</h2>
              <p className="text-sm text-shop-text-variant">
                {selected.customer.name} · {selected.customer.phone} · {selected.customer.province}
              </p>
              <p className="text-sm text-shop-text-variant">
                {selected.customer.address} {selected.customer.postalCode}
              </p>
              <p className="text-sm text-shop-text-variant">
                Payment: {selected.payment === "transfer" ? "Bank transfer / PromptPay" : "Order via LINE"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <select value={newStatus} onChange={(event) => setNewStatus(event.target.value)} className={inputClass}>
                {orderStatuses.map((step) => (
                  <option key={step.value} value={step.value}>
                    {step.label}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleUpdate}
                disabled={saving || newStatus === selected.status}
                className="h-11 rounded-full bg-shop-primary px-5 text-sm font-semibold text-shop-on-primary hover:bg-shop-primary-hover disabled:opacity-60"
              >
                {saving ? "Saving..." : "Update status"}
              </button>
            </div>
          </div>

          {message && (
            <div className="mt-4">
              <Banner variant="success">{message}</Banner>
            </div>
          )}
          {error && (
            <div className="mt-4">
              <Banner variant="error">{error}</Banner>
            </div>
          )}

          <ul className="mt-5 flex flex-col border-t border-shop-outline">
            {selected.items.map((item) => (
              <li key={item.code} className="flex items-center gap-3 border-b border-shop-outline py-3">
                <img src={item.image} alt={item.name} className="h-14 w-10 shrink-0 rounded-lg bg-shop-card-high object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-shop-text">{item.name}</p>
                  <p className="font-mono text-xs text-shop-text-variant">
                    {item.set} · Qty {item.quantity}
                  </p>
                </div>
                <p className="text-sm font-semibold text-shop-text">{baht(item.price * item.quantity)}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-right text-sm text-shop-text-variant">
            Shipping {baht(selected.shippingFee)} · Total{" "}
            <span className="font-display text-lg font-bold text-shop-primary">{baht(selected.total)}</span>
          </p>
        </div>
      )}
    </div>
  );
}