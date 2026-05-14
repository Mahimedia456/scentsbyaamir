import { CheckCircle2 } from "lucide-react";
import { useParams } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { formatPKR } from "../context/CartContext";

export default function OrderReceivedPage() {
  const { orderNo } = useParams();

  let order = null;
  try {
    order = JSON.parse(localStorage.getItem("sba_last_order") || "null");
  } catch {
    order = null;
  }

  return (
    <main className="min-h-screen bg-[#0b0b0b] text-white">
      <Header />

      <section className="luxury-container flex min-h-screen items-center justify-center pb-24 pt-40">
        <div className="w-full max-w-4xl border border-white/10 bg-[#111] p-8 text-center md:p-14">
          <CheckCircle2 size={72} className="mx-auto text-[#d4af37]" />

          <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.4em] text-[#d4af37]">
            Order Placed
          </p>

          <h1 className="mt-5 font-display text-5xl font-black md:text-7xl">
            Order Received
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/55">
            Thank you. Your Scents by Aamir order has been received. Our team
            will contact you for confirmation and delivery updates.
          </p>

          <div className="mt-10 grid gap-4 border-y border-white/10 py-8 md:grid-cols-3">
            <OrderInfo label="Order Number" value={orderNo || order?.orderNo || "SBA-000000"} />
            <OrderInfo label="Payment" value={order?.customer?.payment || "Cash on Delivery"} />
            <OrderInfo label="Total" value={formatPKR(order?.total || 0)} />
          </div>

          {order?.items?.length > 0 && (
            <div className="mt-10 text-left">
              <h2 className="mb-5 font-display text-3xl font-bold">
                Order Items
              </h2>

              <div className="space-y-3">
                {order.items.map((item) => (
                  <div
                    key={item.slug}
                    className="flex items-center justify-between border border-white/10 bg-black/25 p-4"
                  >
                    <div>
                      <h3 className="font-display text-xl font-bold">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/40">
                        Qty: {item.qty}
                      </p>
                    </div>
                    <p className="text-sm font-bold">{item.price}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="/shop"
              className="border border-[#d4af37] px-8 py-4 text-xs font-bold uppercase tracking-[0.25em] text-[#d4af37] transition hover:bg-[#d4af37] hover:text-black"
            >
              Continue Shopping
            </a>
            <a
              href="/"
              className="border border-white/15 px-8 py-4 text-xs font-bold uppercase tracking-[0.25em] text-white/70 transition hover:text-white"
            >
              Back to Home
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function OrderInfo({ label, value }) {
  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/35">
        {label}
      </p>
      <p className="mt-2 font-display text-2xl font-bold text-white">{value}</p>
    </div>
  );
}