import { useEffect, useState } from "react";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import logo from "../../assets/logo.png";
import CartDrawer from "../cart/CartDrawer";
import { useCart } from "../../context/CartContext";

const navItems = [
  { label: "Collection", href: "/collection" },
  { label: "Shop", href: "/shop" },
  { label: "Men", href: "/category/men" },
  { label: "Women", href: "/category/women" },
  { label: "Unisex", href: "/category/unisex" },
  { label: "Blog", href: "/blog" },
  { label: "Scent Finder", href: "/scent-finder" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();
    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-[#d4af37]/20 bg-[#070707]/85 py-3 backdrop-blur-2xl"
            : "border-b border-[#d4af37]/10 bg-black/55 py-5 backdrop-blur-xl"
        }`}
      >
        <div className="luxury-container flex items-center justify-between gap-6">
          <a href="/" className="flex shrink-0 items-center gap-3">
            <img
              src={logo}
              alt="Scents by Aamir"
              className="h-10 w-auto object-contain md:h-12"
            />
          </a>

          <nav className="hidden items-center gap-6 xl:flex">
            {navItems.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                className={`text-[11px] font-semibold uppercase tracking-[0.22em] transition duration-300 ${
                  index === 0
                    ? "border-b border-[#d4af37] pb-1 text-[#d4af37]"
                    : "text-white/65 hover:text-[#d4af37]"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-5 text-white lg:flex">
            <HeaderIcon>
              <Search size={17} />
            </HeaderIcon>

            <HeaderIcon>
              <Heart size={17} />
            </HeaderIcon>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative text-white/75 transition duration-300 hover:-translate-y-0.5 hover:text-[#d4af37]"
              aria-label="Open cart"
            >
              <ShoppingBag size={17} />

              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#d4af37] text-[10px] font-bold text-black">
                  {cartCount}
                </span>
              )}
            </button>

            <HeaderIcon>
              <User size={17} />
            </HeaderIcon>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="rounded-full border border-white/15 p-3 text-white xl:hidden"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[80] bg-[#070707]/95 backdrop-blur-2xl xl:hidden">
          <div className="flex items-center justify-between border-b border-white/10 p-5">
            <img src={logo} alt="Scents by Aamir" className="h-12 w-auto" />

            <button
              onClick={() => setOpen(false)}
              className="rounded-full border border-white/15 p-3 text-white"
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
          </div>

          <div className="flex flex-col gap-2 p-5">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 font-display text-2xl font-bold text-white"
              >
                {item.label}
              </a>
            ))}

            <button
              onClick={() => {
                setOpen(false);
                setIsCartOpen(true);
              }}
              className="rounded-2xl border border-[#d4af37]/40 bg-[#d4af37]/10 px-5 py-4 text-left font-display text-2xl font-bold text-[#d4af37]"
            >
              Cart Bag ({cartCount})
            </button>
          </div>
        </div>
      )}

      <CartDrawer />
    </>
  );
}

function HeaderIcon({ children }) {
  return (
    <button className="text-white/75 transition duration-300 hover:-translate-y-0.5 hover:text-[#d4af37]">
      {children}
    </button>
  );
}