import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { formatPKR, useCart } from "../../context/CartContext";

export default function CartDrawer() {
  const {
    cartItems,
    subtotal,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQty,
  } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] bg-black/65 backdrop-blur-md"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="ml-auto flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#0d0d0d]"
          >
            <div className="flex items-center justify-between border-b border-white/10 p-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#d4af37]">
                  Your Bag
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold text-white">
                  Cart Preview
                </h2>
              </div>

              <button
                onClick={() => setIsCartOpen(false)}
                className="rounded-full border border-white/15 p-3 text-white transition hover:bg-white hover:text-black"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {cartItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag size={48} className="text-white/25" />
                  <h3 className="mt-5 font-display text-3xl font-bold text-white">
                    Your bag is empty
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/50">
                    Add a fragrance to begin your luxury scent experience.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  {cartItems.map((item) => (
                    <div
                      key={item.slug}
                      className="grid grid-cols-[92px_1fr] gap-4 border border-white/10 bg-white/[0.03] p-3"
                    >
                      <div className="aspect-square bg-black">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-contain p-3"
                          onError={(event) => {
                            event.currentTarget.src = item.fallback;
                          }}
                        />
                      </div>

                      <div>
                        <div className="flex justify-between gap-3">
                          <div>
                            <h3 className="font-display text-xl font-bold text-white">
                              {item.name}
                            </h3>
                            <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#d4af37]/70">
                              {item.size}
                            </p>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.slug)}
                            className="text-white/40 transition hover:text-red-300"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        <div className="mt-4 flex items-center justify-between">
                          <div className="flex items-center border border-white/10">
                            <button
                              onClick={() => updateQty(item.slug, item.qty - 1)}
                              className="p-2 text-white/60 hover:text-white"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="min-w-8 text-center text-sm">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => updateQty(item.slug, item.qty + 1)}
                              className="p-2 text-white/60 hover:text-white"
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          <p className="text-sm font-bold text-white">
                            {item.price}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-white/10 p-6">
              <div className="mb-5 flex justify-between text-sm">
                <span className="uppercase tracking-[0.2em] text-white/45">
                  Subtotal
                </span>
                <span className="font-bold text-white">{formatPKR(subtotal)}</span>
              </div>

              <a
                href="/cart"
                onClick={() => setIsCartOpen(false)}
                className="block w-full border border-[#d4af37] px-6 py-4 text-center text-xs font-bold uppercase tracking-[0.25em] text-[#d4af37] transition hover:bg-[#d4af37] hover:text-black"
              >
                View Full Cart
              </a>

              <a
                href="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="mt-3 block w-full bg-[#d4af37] px-6 py-4 text-center text-xs font-bold uppercase tracking-[0.25em] text-black"
              >
                Checkout
              </a>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}