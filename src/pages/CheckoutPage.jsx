import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FormField } from "../components/FormField";
import { Banner } from "../components/Banner";
import { placeOrder } from "../api/orders";

const SHIPPING_FEE = 50;

const paymentOptions = [
  {
    value: "transfer",
    title: "Bank transfer / PromptPay QR",
    text: "Pay via QR code or bank transfer after placing your order.",
  },
  {
    value: "line",
    title: "Order via LINE",
    text: "Confirm payment and shipping directly with the seller on LINE.",
  },
];

const emptyForm = { name: "", phone: "", address: "", province: "", postalCode: "" };

function baht(value) {
  return `฿${value.toLocaleString()}`;
}

export function CheckoutPage({ items, currentUser, onOrderPlaced }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    ...emptyForm,
    name: currentUser?.name || "",
    phone: currentUser?.phone || "",
  });
  const [payment, setPayment] = useState("transfer");
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const total = subtotal + SHIPPING_FEE;

  function update(field, value) {
    setForm({ ...form, [field]: value });
    setMessage("");
  }

  function validate() {
    const found = {};
    if (!form.name.trim()) {
      found.name = "Full name is required.";
    }
    if (!/^0\d{8,9}$/.test(form.phone.trim())) {
      found.phone = "Enter a valid phone number.";
    }
    if (!form.address.trim()) {
      found.address = "Address is required.";
    }
    if (!form.province.trim()) {
      found.province = "Province is required.";
    }
    if (!/^\d{5}$/.test(form.postalCode.trim())) {
      found.postalCode = "Enter a valid 5-digit postal code";
    }
    return found;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    setMessage("");
    if (Object.keys(found).length > 0) {
      return;
    }
    setBusy(true);
    try {
      const order = await placeOrder({
        user: currentUser,
        items,
        customer: {
          name: form.name.trim(),
          phone: form.phone.trim(),
          address: form.address.trim(),
          province: form.province.trim(),
          postalCode: form.postalCode.trim(),
        },
        payment,
        shippingFee: SHIPPING_FEE,
      });
      onOrderPlaced();
      navigate(`/order-confirmation/${order.id}`, { replace: true });
    } catch (error) {
      setMessage(error.message || "Something went wrong. Please try again.");
      setBusy(false);
    }
  }

  if (!currentUser) {
    return (
      <section className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="font-headline text-headline-lg-mobile text-shop-text md:text-headline-lg">Log in to check out</h1>
        <p className="mt-2 text-body-md text-shop-text-variant">Please log in or create an account to place your order.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/login" className="inline-flex min-h-11 items-center rounded-full bg-shop-primary px-6 text-label-lg font-label text-shop-on-primary hover:bg-shop-primary-hover">
            Log in
          </Link>
          <Link to="/signup" className="inline-flex min-h-11 items-center rounded-full border border-shop-outline bg-shop-card px-6 text-label-lg font-label text-shop-text hover:border-shop-primary">
            Sign up
          </Link>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="font-headline text-headline-lg-mobile text-shop-text md:text-headline-lg">Your cart is empty</h1>
        <Link to="/singles" className="mt-4 inline-block text-label-lg font-label text-shop-primary hover:underline">
          Browse singles
        </Link>
      </section>
    );
  }

  const cardClass = "rounded-xl border border-shop-outline bg-shop-card p-5 md:p-6";

  return (
    <section className="mx-auto max-w-340 px-4 py-8 md:px-8 md:py-10">
      <Link to="/singles" className="text-label-lg font-label text-shop-primary hover:underline">
        Back to shop
      </Link>
      <h1 className="mt-2 font-headline text-headline-lg-mobile text-shop-text md:text-headline-lg">Checkout</h1>

      <form noValidate onSubmit={handleSubmit} className="mt-6 grid gap-6 lg:grid-cols-[1fr_24rem] lg:items-start">
        <div className="flex flex-col gap-6">
          {message && <Banner variant="error">{message}</Banner>}

          <div className={cardClass}>
            <h2 className="font-display text-headline-md text-shop-text">Contact</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <FormField label="Full name" value={form.name} onChange={(value) => update("name", value)} error={errors.name} placeholder="[Full name]" />
              <FormField label="Phone" type="tel" value={form.phone} onChange={(value) => update("phone", value)} error={errors.phone} placeholder="[Phone number]" />
            </div>
          </div>

          <div className={cardClass}>
            <h2 className="font-display text-headline-md text-shop-text">Shipping address</h2>
            <div className="mt-4 flex flex-col gap-4">
              <label className="block">
                <span className="mb-1.5 block text-label-lg font-label text-shop-text">Address</span>
                <textarea
                  rows={3}
                  value={form.address}
                  onChange={(event) => update("address", event.target.value)}
                  placeholder="[Street address, building, sub-district]"
                  className={`w-full rounded-lg border bg-shop-card px-3.5 py-2.5 text-body-md text-shop-text placeholder:text-shop-muted focus:border-shop-primary focus:ring-1 focus:ring-shop-primary focus:outline-none ${
                    errors.address ? "border-red-600" : "border-shop-outline"
                  }`}
                />
                {errors.address && <p className="mt-1.5 text-label-md font-label text-red-700">{errors.address}</p>}
              </label>
              <div className="grid gap-4 md:grid-cols-2">
                <FormField label="Province" value={form.province} onChange={(value) => update("province", value)} error={errors.province} placeholder="[Province]" />
                <FormField label="Postal code" value={form.postalCode} onChange={(value) => update("postalCode", value)} error={errors.postalCode} placeholder="[Postal code]" />
              </div>
            </div>
          </div>

          <div className={cardClass}>
            <h2 className="font-display text-headline-md text-shop-text">Payment method</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {paymentOptions.map((option) => (
                <label
                  key={option.value}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 ${
                    payment === option.value
                      ? "border-shop-primary bg-shop-primary-container"
                      : "border-shop-outline bg-shop-card hover:border-shop-primary"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={option.value}
                    checked={payment === option.value}
                    onChange={() => setPayment(option.value)}
                    className="mt-1 size-4 accent-shop-primary"
                  />
                  <span>
                    <span className="block text-label-lg font-label text-shop-text">{option.title}</span>
                    <span className="mt-1 block text-body-md text-shop-text-variant">{option.text}</span>
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <aside className={`${cardClass} lg:sticky lg:top-24`}>
          <h2 className="font-display text-headline-md text-shop-text">Order summary</h2>
          <ul className="mt-4 flex flex-col">
            {items.map((item) => (
              <li key={item.product.code} className="flex items-center gap-3 border-b border-shop-outline py-3 last:border-b-0">
                <img src={item.product.image} alt={item.product.name} className="h-16 w-12 shrink-0 rounded-lg bg-shop-card-high object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-label-lg font-label text-shop-text">{item.product.name}</p>
                  <p className="font-mono text-label-md text-shop-text-variant">
                    {item.product.set} · Qty {item.quantity}
                  </p>
                </div>
                <p className="text-label-lg font-label text-shop-text">{baht(item.product.price * item.quantity)}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-4 flex flex-col gap-2 border-t border-shop-outline pt-4 text-body-md">
            <div className="flex justify-between">
              <dt className="text-shop-text-variant">Subtotal</dt>
              <dd className="text-shop-text">{baht(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-shop-text-variant">Shipping fee</dt>
              <dd className="text-shop-text">{baht(SHIPPING_FEE)}</dd>
            </div>
            <div className="flex items-center justify-between border-t border-shop-outline pt-3">
              <dt className="text-label-lg font-label text-shop-text">Total</dt>
              <dd className="font-display text-headline-md text-shop-primary">{baht(total)}</dd>
            </div>
          </dl>
          <button
            type="submit"
            disabled={busy}
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-shop-primary text-label-lg font-label text-shop-on-primary hover:bg-shop-primary-hover disabled:opacity-60"
          >
            {busy ? "Placing order..." : "Place order"}
          </button>
        </aside>
      </form>
    </section>
  );
}