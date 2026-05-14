import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderReceivedPage from "./pages/OrderReceivedPage";
import ScentFinderPage from "./pages/ScentFinderPage";
import CollectionPage from "./pages/collections/CollectionPage";
import ProductDetailPage from "./pages/product/ProductDetailPage";
import BrandIntro from "./components/intro/BrandIntro";

function PlaceholderPage({ title }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#080808] px-6 text-center text-white">
      <div>
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-[#d4af37]">
          Coming next
        </p>
        <h1 className="font-display text-5xl font-black">{title}</h1>
      </div>
    </div>
  );
}

export default function App() {
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem("sba_intro_seen");

    if (!alreadyShown) {
      setShowIntro(true);
    }
  }, []);

  function finishIntro() {
    sessionStorage.setItem("sba_intro_seen", "true");
    setShowIntro(false);
  }

  return (
    <BrowserRouter>
      <BrandIntro show={showIntro} onFinish={finishIntro} />

      <Routes>
        <Route path="/" element={<HomePage />} />

        {/* All collection / shop aliases */}
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/collection" element={<ShopPage />} />
        <Route path="/collections" element={<ShopPage />} />
        <Route path="/all-collection" element={<ShopPage />} />

        {/* Category collection pages */}
        <Route path="/category/men" element={<CollectionPage type="men" />} />
        <Route path="/category/women" element={<CollectionPage type="women" />} />
        <Route path="/category/unisex" element={<CollectionPage type="unisex" />} />

        {/* Dynamic product detail */}
        <Route path="/product/:slug" element={<ProductDetailPage />} />

        {/* Ecommerce flow */}
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-received/:orderNo" element={<OrderReceivedPage />} />

        {/* Experience pages */}
        <Route path="/scent-finder" element={<ScentFinderPage />} />

        <Route path="/blog" element={<PlaceholderPage title="Scent Stories" />} />
        <Route
          path="/order-tracking"
          element={<PlaceholderPage title="Order Tracking" />}
        />

        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}