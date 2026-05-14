import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { formatPKR, priceNumber, useCart } from "../context/CartContext";

export default function CartPage() {
  const { cartItems, subtotal, updateQty, removeFromCart } = useCart();
  const shipping = cartItems.length > 0 ? 250 : 0;
  const total = subtotal + shipping;

  return (
    <main className="min-h-screen bg-[#0b0b0b] text-white">
      <Header />

      <section className="luxury-container pb-24 pt-40">
        <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.4em] text-[#d4af37]">
          Shopping Bag
        </p>

        <h1 className="font-display text-5xl font-black md:text-7xl">
          Your Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="mt-20 flex flex-col items-center justify-center border border-white/10 bg-[#111] px-6 py-24 text-center">
            <ShoppingBag size={56} className="text-white/25" />
            <h2 className="mt-6 font-display text-4xl font-bold">
              Your bag is empty
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-white/50">
              Add your favorite Scents by Aamir fragrance and continue checkout.
            </p>
            <a
              href="/shop"
              className="mt-8 border border-[#d4af37] px-8 py-4 text-xs font-bold uppercase tracking-[0.25em] text-[#d4af37] transition hover:bg-[#d4af37] hover:text-black"
            >
              Shop Collection
            </a>
          </div>
        ) : (
          <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_380px]">
            <div className="space-y-5">
              {cartItems.map((item) => (
                <div
                  key={item.slug}
                  className="grid gap-5 border border-white/10 bg-[#111] p-5 md:grid-cols-[160px_1fr_auto]"
                >
                  <div className="aspect-square bg-black">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-contain p-4"
                      onError={(event) => {
                        event.currentTarget.src = item.fallback;
                      }}
                    />
                  </div>

                  <div>
                    <h2 className="font-display text-3xl font-bold">
                      {item.name}
                    </h2>
                    <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#d4af37]/70">
                      {item.size}
                    </p>
                    <p className="mt-4 text-sm text-white/50">
                      {item.inspired}
                    </p>

                    <button
                      onClick={() => removeFromCart(item.slug)}
                      className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-white/40 transition hover:text-red-300"
                    >
                      <Trash2 size={15} />
                      Remove
                    </button>
                  </div>

                  <div className="flex flex-col justify-between gap-5 md:items-end">
                    <p className="font-bold">{item.price}</p>

                    <div className="flex items-center border border-white/15">
                      <button
                        onClick={() => updateQty(item.slug, item.qty - 1)}
                        className="p-3 text-white/60 hover:text-white"
                      >
                        <Minus size={15} />
                      </button>
                      <span className="min-w-10 text-center text-sm">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => updateQty(item.slug, item.qty + 1)}
                        className="p-3 text-white/60 hover:text-white"
                      >
                        <Plus size={15} />
                      </button>
                    </div>

                    <p className="text-sm text-white/50">
                      {formatPKR(priceNumber(item.price) * item.qty)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <OrderSummary subtotal={subtotal} shipping={shipping} total={total} />
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}

function OrderSummary({ subtotal, shipping, total }) {
  return (
    <aside className="h-fit border border-white/10 bg-[#111] p-7 lg:sticky lg:top-28">
      <h2 className="font-display text-3xl font-bold">Order Summary</h2>

      <div className="mt-8 space-y-4 border-b border-white/10 pb-6 text-sm">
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

      <a
        href="/checkout"
        className="mt-8 block w-full bg-[#d4af37] px-7 py-4 text-center text-xs font-bold uppercase tracking-[0.25em] text-black"
      >
        Continue to Checkout
      </a>

      <a
        href="/shop"
        className="mt-3 block w-full border border-white/15 px-7 py-4 text-center text-xs font-bold uppercase tracking-[0.25em] text-white/70 transition hover:text-white"
      >
        Continue Shopping
      </a>
    </aside>
  );
}