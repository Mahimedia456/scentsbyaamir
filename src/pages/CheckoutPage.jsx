import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { formatPKR, priceNumber, useCart } from "../context/CartContext";

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, subtotal, clearCart } = useCart();
  const shipping = cartItems.length > 0 ? 250 : 0;
  const total = subtotal + shipping;

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    city: "",
    address: "",
    notes: "",
    payment: "Cash on Delivery",
  });

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function placeOrder(event) {
    event.preventDefault();

    const orderNo = `SBA-${Date.now().toString().slice(-6)}`;

    localStorage.setItem(
      "sba_last_order",
      JSON.stringify({
        orderNo,
        customer: form,
        items: cartItems,
        subtotal,
        shipping,
        total,
        placedAt: new Date().toISOString(),
      })
    );

    clearCart();
    navigate(`/order-received/${orderNo}`);
  }

  return (
    <main className="min-h-screen bg-[#0b0b0b] text-white">
      <Header />

      <section className="luxury-container pb-24 pt-40">
        <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.4em] text-[#d4af37]">
          Secure Checkout
        </p>

        <h1 className="font-display text-5xl font-black md:text-7xl">
          Complete Your Order
        </h1>

        <form onSubmit={placeOrder} className="mt-14 grid gap-10 lg:grid-cols-[1fr_390px]">
          <div className="space-y-8">
            <CheckoutPanel title="Contact Information">
              <div className="grid gap-5 md:grid-cols-2">
                <Input label="First Name" value={form.firstName} onChange={(v) => updateField("firstName", v)} required />
                <Input label="Last Name" value={form.lastName} onChange={(v) => updateField("lastName", v)} required />
                <Input label="Phone" value={form.phone} onChange={(v) => updateField("phone", v)} required />
                <Input label="Email" value={form.email} onChange={(v) => updateField("email", v)} type="email" />
              </div>
            </CheckoutPanel>

            <CheckoutPanel title="Delivery Address">
              <div className="grid gap-5">
                <Input label="City" value={form.city} onChange={(v) => updateField("city", v)} required />
                <Input label="Full Address" value={form.address} onChange={(v) => updateField("address", v)} required />
                <Textarea label="Order Notes" value={form.notes} onChange={(v) => updateField("notes", v)} />
              </div>
            </CheckoutPanel>

            <CheckoutPanel title="Payment Method">
              <div className="grid gap-4 md:grid-cols-2">
                {["Cash on Delivery", "Bank Transfer"].map((method) => (
                  <label
                    key={method}
                    className={`cursor-pointer border p-5 transition ${
                      form.payment === method
                        ? "border-[#d4af37] bg-[#d4af37]/10"
                        : "border-white/10 bg-white/[0.03]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method}
                      checked={form.payment === method}
                      onChange={(event) => updateField("payment", event.target.value)}
                      className="mr-3 text-[#d4af37] focus:ring-0"
                    />
                    <span className="text-sm font-bold">{method}</span>
                  </label>
                ))}
              </div>
            </CheckoutPanel>
          </div>

          <aside className="h-fit border border-white/10 bg-[#111] p-7 lg:sticky lg:top-28">
            <h2 className="font-display text-3xl font-bold">Your Order</h2>

            <div className="mt-7 space-y-5">
              {cartItems.map((item) => (
                <div key={item.slug} className="flex gap-4 border-b border-white/10 pb-4">
                  <div className="h-20 w-20 bg-black">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-contain p-2"
                      onError={(event) => {
                        event.currentTarget.src = item.fallback;
                      }}
                    />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-display text-xl font-bold">{item.name}</h3>
                    <p className="mt-1 text-xs text-white/45">Qty: {item.qty}</p>
                    <p className="mt-2 text-sm text-white/70">
                      {formatPKR(priceNumber(item.price) * item.qty)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 space-y-4 border-b border-white/10 pb-6 text-sm">
              <div className="flex justify-between text-white/55">
                <span>Subtotal</span>
                <span>{formatPKR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-white/55">
                <span>Shipping</span>
                <span>{formatPKR(shipping)}</span>
              </div>
            </div>

            <div className="mt-6 flex justify-between font-display text-2xl font-bold">
              <span>Total</span>
              <span>{formatPKR(total)}</span>
            </div>

            <button
              type="submit"
              disabled={cartItems.length === 0}
              className="mt-8 w-full bg-[#d4af37] px-7 py-4 text-xs font-bold uppercase tracking-[0.25em] text-black disabled:cursor-not-allowed disabled:opacity-40"
            >
              Place Order
            </button>
          </aside>
        </form>
      </section>

      <Footer />
    </main>
  );
}

function CheckoutPanel({ title, children }) {
  return (
    <section className="border border-white/10 bg-[#111] p-7">
      <h2 className="mb-6 font-display text-3xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

function Input({ label, value, onChange, type = "text", required = false }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.24em] text-[#d4af37]">
        {label}
      </span>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(event) => onChange(event.target.value)}
        className="w-full border border-white/15 bg-black/25 px-4 py-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#d4af37]"
      />
    </label>
  );
}

function Textarea({ label, value, onChange }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.24em] text-[#d4af37]">
        {label}
      </span>
      <textarea
        value={value}
        rows={4}
        onChange={(event) => onChange(event.target.value)}
        className="w-full resize-none border border-white/15 bg-black/25 px-4 py-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#d4af37]"
      />
    </label>
  );
}