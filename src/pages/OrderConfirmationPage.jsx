import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Icon } from "../components/Icon";
import { fetchOrderById } from "../api/orders";

function baht(value) {
  return `฿${value.toLocaleString()}`;
}

export function OrderConfirmationPage({ currentUser }) {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let ignore = false;
    fetchOrderById(orderId)
      .then((data) => {
        if (!ignore) {
          setOrder(data);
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
  }, [orderId]);

  if (status === "loading") {
    return <p className="mx-auto max-w-3xl px-4 py-16 text-center text-body-md text-shop-text-variant">Loading order...</p>;
  }

  if (status === "error" || !currentUser || order.userId !== currentUser.id) {
    return (
      <section className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="font-headline text-headline-lg-mobile text-shop-text md:text-headline-lg">Order not found</h1>
        <Link to="/" className="mt-4 inline-block text-label-lg font-label text-shop-primary hover:underline">
          Back to home
        </Link>
      </section>
    );
  }

  const cardClass = "rounded-xl border border-shop-outline bg-shop-card p-5 md:p-6";

  return (
    <section className="mx-auto max-w-4xl px-4 py-8 md:px-8 md:py-10">
      <div className={`${cardClass} flex flex-col items-center text-center`}>
        <span className="flex size-14 items-center justify-center rounded-full bg-shop-success-container text-green-700">
          <Icon name="check_circle" className="text-headline-md" />
        </span>
        <h1 className="mt-3 font-headline text-headline-lg-mobile text-shop-text md:text-headline-lg">Order placed</h1>
        <p className="mt-1 text-body-md text-shop-text-variant">Thank you for shopping with us.</p>
        <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-shop-primary-container px-4 py-1.5 text-label-lg font-label text-shop-on-primary-container">
          Order number: <span className="font-mono">{order.orderNumber}</span>
        </p>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className={cardClass}>
          <h2 className="font-display text-headline-md text-shop-text">Payment instructions</h2>
          {order.payment === "transfer" ? (
            <div className="mt-4 flex flex-col gap-4">
              <div className="flex h-44 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-shop-outline bg-shop-primary-container text-shop-on-primary-container">
                <Icon name="qr_code_2" className="text-headline-md" />
                <span className="text-label-md font-label">[QR placeholder]</span>
              </div>
              <div className="rounded-lg bg-shop-card-low p-4">
                <p className="text-label-lg font-label text-shop-text">Bank transfer details</p>
                <p className="mt-1 text-body-md text-shop-text-variant">[bank details]</p>
              </div>
              <p className="text-body-md text-shop-text-variant">
                Transfer {baht(order.total)} and include {order.orderNumber} as the reference.
              </p>
            </div>
          ) : (
            <div className="mt-4 rounded-lg bg-shop-card-low p-4">
              <p className="text-label-lg font-label text-shop-text">Order via LINE</p>
              <p className="mt-1 text-body-md text-shop-text-variant">
                Send {order.orderNumber} to [LINE ID] to confirm payment and shipping.
              </p>
            </div>
          )}
        </div>

        <div className={cardClass}>
          <h2 className="font-display text-headline-md text-shop-text">Order summary</h2>
          <ul className="mt-4 flex flex-col">
            {order.items.map((item) => (
              <li key={item.code} className="flex items-center justify-between gap-3 border-b border-shop-outline py-3 last:border-b-0">
                <div className="min-w-0">
                  <p className="truncate text-label-lg font-label text-shop-text">{item.name}</p>
                  <p className="font-mono text-label-md text-shop-text-variant">
                    {item.set} · Qty {item.quantity}
                  </p>
                </div>
                <p className="text-label-lg font-label text-shop-text">{baht(item.price * item.quantity)}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-4 flex flex-col gap-2 border-t border-shop-outline pt-4 text-body-md">
            <div className="flex justify-between">
              <dt className="text-shop-text-variant">Subtotal</dt>
              <dd className="text-shop-text">{baht(order.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-shop-text-variant">Shipping fee</dt>
              <dd className="text-shop-text">{baht(order.shippingFee)}</dd>
            </div>
            <div className="flex items-center justify-between border-t border-shop-outline pt-3">
              <dt className="text-label-lg font-label text-shop-text">Total</dt>
              <dd className="font-display text-headline-md text-shop-primary">{baht(order.total)}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link to="/account/orders" className="inline-flex min-h-11 items-center rounded-full bg-shop-primary px-6 text-label-lg font-label text-shop-on-primary hover:bg-shop-primary-hover">
          View my orders
        </Link>
        <Link to="/singles" className="inline-flex min-h-11 items-center rounded-full border border-shop-outline bg-shop-card px-6 text-label-lg font-label text-shop-text hover:border-shop-primary">
          Continue shopping
        </Link>
      </div>
    </section>
  );
}