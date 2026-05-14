import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ShoppingBag, SlidersHorizontal, X } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import {
  fragranceFamilies,
  occasions,
  shopProducts,
} from "../data/shopProducts";

const GOLD = "#d4af37";

export default function ShopPage() {
  const [selectedFamilies, setSelectedFamilies] = useState([]);
  const [selectedOccasions, setSelectedOccasions] = useState([]);
  const [sort, setSort] = useState("Featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let items = [...shopProducts];

    if (selectedFamilies.length > 0) {
      items = items.filter((item) => selectedFamilies.includes(item.family));
    }

    if (selectedOccasions.length > 0) {
      items = items.filter((item) => selectedOccasions.includes(item.occasion));
    }

    if (sort === "Price: Low to High") {
      items.sort((a, b) => priceNumber(a.price) - priceNumber(b.price));
    }

    if (sort === "Price: High to Low") {
      items.sort((a, b) => priceNumber(b.price) - priceNumber(a.price));
    }

    if (sort === "A to Z") {
      items.sort((a, b) => a.name.localeCompare(b.name));
    }

    return items;
  }, [selectedFamilies, selectedOccasions, sort]);

  function toggleFamily(value) {
    setSelectedFamilies((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    );
  }

  function toggleOccasion(value) {
    setSelectedOccasions((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#0b0b0b] text-white">
      <div className="noise-layer" />
      <Header />

      <section className="relative px-5 pb-12 pt-36 text-center md:pt-40">
        <motion.span
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="mb-5 block text-[11px] font-bold uppercase tracking-[0.48em] text-[#d4af37]"
        >
          Artisanal Fragrances
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          className="font-display text-5xl font-black leading-none md:text-8xl"
        >
          The Collection
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: 220 }}
          transition={{ delay: 0.25, duration: 0.8 }}
          className="mx-auto mt-9 h-px bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"
        />
      </section>

      <section className="luxury-container grid gap-10 pb-28 md:grid-cols-[280px_1fr]">
        <button
          onClick={() => setMobileFiltersOpen(true)}
          className="flex items-center justify-center gap-3 border border-[#d4af37]/40 px-5 py-4 text-xs font-bold uppercase tracking-[0.25em] text-[#d4af37] md:hidden"
        >
          <SlidersHorizontal size={16} />
          Filters
        </button>

        <aside className="hidden md:block">
          <div className="sticky top-32 space-y-10">
            <FilterGroup
              title="Fragrance Family"
              items={fragranceFamilies}
              selected={selectedFamilies}
              onToggle={toggleFamily}
            />

            <IntensityFilter />

            <FilterGroup
              title="Occasion"
              items={occasions}
              selected={selectedOccasions}
              onToggle={toggleOccasion}
            />
          </div>
        </aside>

        <div>
          <div className="mb-10 flex flex-col justify-between gap-5 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
            <p className="text-sm text-white/55">
              Showing{" "}
              <span className="font-bold text-white">
                {filteredProducts.length}
              </span>{" "}
              artisan creations
            </p>

            <label className="flex items-center gap-4 text-xs uppercase tracking-[0.22em] text-white/45">
              Sort by:
              <div className="relative">
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  className="appearance-none border border-white/10 bg-transparent px-4 py-3 pr-10 text-xs font-bold uppercase tracking-[0.22em] text-white outline-none focus:border-[#d4af37]"
                >
                  <option className="bg-[#111]" value="Featured">
                    Featured
                  </option>
                  <option className="bg-[#111]" value="Price: Low to High">
                    Price: Low to High
                  </option>
                  <option className="bg-[#111]" value="Price: High to Low">
                    Price: High to Low
                  </option>
                  <option className="bg-[#111]" value="A to Z">
                    A to Z
                  </option>
                </select>
                <ChevronDown
                  size={15}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/55"
                />
              </div>
            </label>
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProducts.map((product, index) => (
              <ShopProductCard
                key={product.id}
                product={product}
                index={index}
              />
            ))}
          </motion.div>

          <div className="mt-24 text-center">
            <button className="border border-[#d4af37] px-12 py-4 text-xs font-bold uppercase tracking-[0.25em] text-[#d4af37] transition hover:bg-[#d4af37] hover:text-black">
              Discover More
            </button>
          </div>
        </div>
      </section>

      <JournalSection />
      <Footer />

      {mobileFiltersOpen && (
        <MobileFilters
          selectedFamilies={selectedFamilies}
          selectedOccasions={selectedOccasions}
          toggleFamily={toggleFamily}
          toggleOccasion={toggleOccasion}
          onClose={() => setMobileFiltersOpen(false)}
        />
      )}
    </main>
  );
}

function FilterGroup({ title, items, selected, onToggle }) {
  return (
    <div>
      <h3 className="mb-6 border-b border-[#d4af37]/10 pb-2 text-[11px] font-bold uppercase tracking-[0.28em] text-[#d4af37]">
        {title}
      </h3>

      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item}>
            <label className="group flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={selected.includes(item)}
                onChange={() => onToggle(item)}
                className="h-4 w-4 rounded-none border-white/30 bg-transparent text-[#d4af37] focus:ring-0 focus:ring-offset-0"
              />
              <span className="text-sm text-white/55 transition group-hover:text-white">
                {item}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

function IntensityFilter() {
  return (
    <div>
      <h3 className="mb-6 border-b border-[#d4af37]/10 pb-2 text-[11px] font-bold uppercase tracking-[0.28em] text-[#d4af37]">
        Intensity
      </h3>

      <div className="space-y-3">
        <div className="flex justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
          <span>Subtle</span>
          <span>Profound</span>
        </div>

        <div className="relative h-1 bg-white/10">
          <div className="absolute left-1/4 right-0 h-full bg-[#d4af37]" />
          <div className="absolute left-1/4 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-[#d4af37] bg-white" />
          <div className="absolute right-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-[#d4af37] bg-white" />
        </div>
      </div>
    </div>
  );
}

function ShopProductCard({ product, index }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-90px" }}
      transition={{ duration: 0.65, delay: (index % 3) * 0.06 }}
      className="group relative flex flex-col border border-transparent p-3 transition duration-500 hover:border-[#d4af37]/70"
    >
      <a
        href={`/product/${product.slug}`}
        className="relative mb-6 aspect-[3/4] overflow-hidden bg-[#151515]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(212,175,55,0.18),transparent_44%)] opacity-0 transition duration-700 group-hover:opacity-100" />

        <img
          src={product.image}
          alt={product.name}
          className="relative z-10 h-full w-full object-contain p-7 transition duration-700 group-hover:scale-105"
          onError={(event) => {
            event.currentTarget.src = product.fallback;
            event.currentTarget.className =
              "h-full w-full object-cover transition duration-700 group-hover:scale-105";
          }}
        />

        <div className="absolute inset-0 bg-black/10 opacity-0 transition duration-500 group-hover:opacity-100" />

        <button className="absolute bottom-4 right-4 translate-y-4 rounded-full bg-white p-3 text-black opacity-0 transition duration-300 hover:bg-[#d4af37] group-hover:translate-y-0 group-hover:opacity-100">
          <ShoppingBag size={18} />
        </button>
      </a>

      <h3 className="font-display text-2xl font-bold text-white">
        {product.name}
      </h3>

      <p className="mt-2 text-[11px] italic tracking-[0.16em] text-[#d4af37]/75">
        {product.inspired}
      </p>

      <div className="mt-5 flex items-center justify-between gap-4">
        <span className="text-sm font-semibold text-white">
          {product.price}
        </span>
        <span className="text-[11px] uppercase tracking-[0.12em] text-white/35">
          {product.size}
        </span>
      </div>
    </motion.article>
  );
}

function JournalSection() {
  return (
    <section className="border-t border-white/10 bg-[#101010] py-28">
      <motion.div
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.75 }}
        className="mx-auto max-w-3xl px-5 text-center"
      >
        <h2 className="font-display text-5xl font-black italic text-white md:text-7xl">
          The Journal
        </h2>

        <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-white/55 md:text-base">
          Sign up for exclusive early access to our limited reserve blends and
          invitations to private scent gallery events.
        </p>

        <form className="mx-auto mt-10 flex max-w-md flex-col gap-4 sm:flex-row">
          <input
            type="email"
            placeholder="ENTER YOUR EMAIL"
            className="flex-1 border border-white/20 bg-transparent px-4 py-3 text-xs uppercase tracking-[0.18em] text-white outline-none placeholder:text-white/35 focus:border-[#d4af37]"
          />
          <button className="border border-[#d4af37] px-8 py-3 text-xs font-bold uppercase tracking-[0.25em] text-[#d4af37] transition hover:bg-[#d4af37] hover:text-black">
            Join
          </button>
        </form>
      </motion.div>
    </section>
  );
}

function MobileFilters({
  selectedFamilies,
  selectedOccasions,
  toggleFamily,
  toggleOccasion,
  onClose,
}) {
  return (
    <div className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-xl md:hidden">
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: 0 }}
        exit={{ x: "-100%" }}
        transition={{ duration: 0.35 }}
        className="h-full w-[86%] max-w-sm overflow-y-auto border-r border-white/10 bg-[#0f0f0f] p-6"
      >
        <div className="mb-8 flex items-center justify-between">
          <h3 className="font-display text-3xl font-bold text-white">
            Filters
          </h3>
          <button
            onClick={onClose}
            className="rounded-full border border-white/15 p-3 text-white"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-10">
          <FilterGroup
            title="Fragrance Family"
            items={fragranceFamilies}
            selected={selectedFamilies}
            onToggle={toggleFamily}
          />
          <IntensityFilter />
          <FilterGroup
            title="Occasion"
            items={occasions}
            selected={selectedOccasions}
            onToggle={toggleOccasion}
          />
        </div>

        <button
          onClick={onClose}
          className="mt-10 w-full bg-[#d4af37] px-6 py-4 text-xs font-bold uppercase tracking-[0.25em] text-black"
        >
          Apply Filters
        </button>
      </motion.div>
    </div>
  );
}

function priceNumber(price) {
  return Number(String(price).replace(/[^\d]/g, "")) || 0;
}