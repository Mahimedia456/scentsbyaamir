import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem("sba_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("sba_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  function addToCart(product, qty = 1) {
    setCartItems((current) => {
      const existing = current.find((item) => item.slug === product.slug);

      if (existing) {
        return current.map((item) =>
          item.slug === product.slug
            ? { ...item, qty: item.qty + qty }
            : item
        );
      }

      return [
        ...current,
        {
          slug: product.slug,
          name: product.name,
          inspired: product.inspired,
          price: product.price,
          image: product.image,
          fallback: product.fallback,
          size: product.size || "50ml",
          qty,
        },
      ];
    });

    setIsCartOpen(true);
  }

  function removeFromCart(slug) {
    setCartItems((current) => current.filter((item) => item.slug !== slug));
  }

  function updateQty(slug, qty) {
    const nextQty = Math.max(1, Number(qty) || 1);

    setCartItems((current) =>
      current.map((item) =>
        item.slug === slug ? { ...item, qty: nextQty } : item
      )
    );
  }

  function clearCart() {
    setCartItems([]);
  }

  const subtotal = useMemo(() => {
    return cartItems.reduce((sum, item) => {
      return sum + priceNumber(item.price) * item.qty;
    }, 0);
  }, [cartItems]);

  const cartCount = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.qty, 0);
  }, [cartItems]);

  const value = {
    cartItems,
    cartCount,
    subtotal,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}

export function formatPKR(amount) {
  return `Rs. ${Number(amount || 0).toLocaleString("en-PK")}`;
}

export function priceNumber(price) {
  return Number(String(price || "").replace(/[^\d]/g, "")) || 0;
}