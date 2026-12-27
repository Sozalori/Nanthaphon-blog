import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../components/Icon";
import { OrderStatusBadge, orderStatuses } from "../components/OrderStatusBadge";
import { fetchMyOrders } from "../api/orders";
import { baht, formatDate } from "../utils/format";

export function MyOrdersPage({ currentUser }) {
  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState("loading");
  const [reload, setReload] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const detailRef = useRef(null);

  useEffect(() => {
    let ignore = false;
    setStatus("loading");
    fetchMyOrders(currentUser.id)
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
  }, [currentUser.id, reload]);

  useEffect(() => {
    if (selectedId && detailRef.current) {
      detailRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [selectedId]);

  const selected = orders.find((order) => order.id === selectedId) || orders[0];
  const stepIndex = selected ? orderStatuses.findIndex((step) => step.value === selected.status) : 0;

  function stepBoxClass(index) {
    if (index < stepIndex) {
      return "border-transparent bg-shop-success-container";
    }
    if (index === stepIndex) {
      return "border-shop-primary bg-shop-primary-container";
    }
    return "border-transparent bg-shop-card-low";
  }

  function stepDotClass(index) {
    if (index < stepIndex) {
      return "bg-green-700 text-white";
    }
    if (index === stepIndex) {
      return "bg-shop-primary text-shop-on-primary";
    }
    return "bg-shop-card-high text-shop-muted";
  }

  return (
    <div>
      <h1 className="font-headline text-headline-lg-mobile text-shop-text md:text-headline-lg">My orders</h1>

      {status === "loading" && (
        <div className="mt-6 flex flex-col gap-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-16 animate-pulse rounded-xl bg-shop-card-high" />
          ))}
        </div>
      )}

      {status === "error" && (
        <div className="mt-6 rounded-xl border border-red-300 bg-shop-card p-6 text-center">
          <p className="text-body-md text-shop-text">Could not load your orders.</p>
          <button
            type="button"
            onClick={() => setReload(reload + 1)}
            className="mt-3 rounded-full border border-shop-outline px-4 py-2 text-label-lg font-label hover:bg-shop-card-low"
          >
            Try again
          </button>
        </div>
      )}

      {status === "ready" && orders.length === 0 && (
        <div className="mt-6 flex flex-col items-center rounded-xl border border-dashed border-shop-outline bg-shop-card p-10 text-center">
          <Icon name="receipt_long" className="text-headline-lg text-shop-muted" />
          <p className="mt-2 text-label-lg font-label text-shop-text">No orders yet</p>
          <p className="text-body-md text-shop-text-variant">Your completed orders will appear here.</p>
          <Link
            to="/singles"
            className="mt-4 inline-flex min-h-11 items-center rounded-full bg-shop-primary px-6 text-label-lg font-label text-shop-on-primary hover:bg-shop-primary-hover"
          >
            Browse singles
          </Link>
        </div>
      )}

      {status === "ready" && orders.length > 0 && (
        <>
          <ul className="mt-6 overflow-hidden rounded-xl border border-shop-outline bg-shop-card">
            {orders.map((order) => (
              <li key={order.id} className="border-b border-shop-outline last:border-b-0">
                <button
                  type="button"
                  onClick={() => setSelectedId(order.id)}
                  className={`flex w-full flex-wrap items-center justify-between gap-3 px-5 py-4 text-left hover:bg-shop-card-low ${
                    selected && selected.id === order.id ? "bg-shop-card-low" : ""
                  }`}
                >
                  <span>
                    <span className="block font-mono text-mono-sm text-shop-primary">{order.orderNumber}</span>
                    <span className="block text-body-md text-shop-text-variant">{formatDate(order.createdAt)}</span>
                  </span>
                  <OrderStatusBadge status={order.status} />
                  <span className="text-label-lg font-label text-shop-text">{baht(order.total)}</span>
                </button>
              </li>
            ))}
          </ul>

          <div ref={detailRef} className="mt-6 rounded-xl border border-shop-outline bg-shop-card p-5 md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-headline-md text-shop-text">Order {selected.orderNumber}</h2>
                <p className="text-body-md text-shop-text-variant">Placed on {formatDate(selected.createdAt)}</p>
              </div>
              <OrderStatusBadge status={selected.status} />
            </div>

            <ol className="mt-5 grid gap-2 md:grid-cols-3">
              {orderStatuses.map((step, index) => (
                <li key={step.value} className={`flex items-center gap-3 rounded-lg border px-4 py-3 ${stepBoxClass(index)}`}>
                  <span className={`flex size-7 shrink-0 items-center justify-center rounded-full text-label-md font-label ${stepDotClass(index)}`}>
                    {index < stepIndex ? <Icon name="check" className="text-body-lg" /> : index + 1}
                  </span>
                  <span className="text-label-lg font-label text-shop-text">{step.label}</span>
                </li>
              ))}
            </ol>

            <ul className="mt-5 flex flex-col border-t border-shop-outline">
              {selected.items.map((item) => (
                <li key={item.code} className="flex items-center gap-3 border-b border-shop-outline py-3">
                  <img src={item.image} alt={item.name} className="h-16 w-12 shrink-0 rounded-lg bg-shop-card-high object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-label-lg font-label text-shop-text">{item.name}</p>
                    <p className="font-mono text-label-md text-shop-text-variant">
                      {item.set} · Qty {item.quantity}
                    </p>
                  </div>
                  <p className="text-label-lg font-label text-shop-text">{baht(item.price * item.quantity)}</p>
                </li>
              ))}
            </ul>

            <dl className="mt-4 flex flex-col gap-2 text-body-md">
              <div className="flex justify-between">
                <dt className="text-shop-text-variant">Shipping fee</dt>
                <dd className="text-shop-text">{baht(selected.shippingFee)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-label-lg font-label text-shop-text">Total</dt>
                <dd className="font-display text-headline-md text-shop-primary">{baht(selected.total)}</dd>
              </div>
            </dl>

            <p className="mt-4 text-body-md text-shop-text-variant">
              Shipping to {selected.customer.name}, {selected.customer.address}, {selected.customer.province}{" "}
              {selected.customer.postalCode}
            </p>
          </div>
        </>
      )}
    </div>
  );
}