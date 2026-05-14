import { useMemo, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Heart,
  SlidersHorizontal,
  ShoppingBag,
} from "lucide-react";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import { collections } from "../../data/collections";

export default function CollectionPage({ type = "men" }) {
  const collection = collections[type] || collections.men;
  const [sortOpen, setSortOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  const products = useMemo(() => collection.products, [collection]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#0b0b0b] text-white">
      <div className="noise-layer" />
      <Header />

      <CollectionHero collection={collection} />
      <IntroFilters
        collection={collection}
        sortOpen={sortOpen}
        setSortOpen={setSortOpen}
        filterOpen={filterOpen}
        setFilterOpen={setFilterOpen}
      />
      <ProductGrid collection={collection} products={products} />
      <Newsletter collection={collection} />
      <Footer />
    </main>
  );
}

function CollectionHero({ collection }) {
  const { scrollY } = useScroll();
  const imageScale = useTransform(scrollY, [0, 700], [1.06, 1.18]);
  const textY = useTransform(scrollY, [0, 700], [0, -80]);
  const fogY = useTransform(scrollY, [0, 700], [0, 120]);

  return (
    <section className="relative flex min-h-[92vh] items-center justify-center overflow-hidden px-5 pt-28">
      <motion.div style={{ scale: imageScale }} className="absolute inset-0">
        <img
          src={collection.heroImage}
          alt={collection.title}
          className="h-full w-full object-cover opacity-60 grayscale transition duration-1000 hover:grayscale-0"
          onError={(event) => {
            event.currentTarget.src = collection.fallbackHero;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-[#0b0b0b]/55 to-[#0b0b0b]" />
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at 50% 45%, ${collection.accent}33, transparent 32%)`,
          }}
        />
      </motion.div>

      <motion.div
        style={{ y: fogY }}
        className="pointer-events-none absolute inset-0"
      >
        <div
          className="absolute left-[8%] top-[20%] h-96 w-96 animate-mist rounded-full blur-3xl"
          style={{ background: `${collection.accent}18` }}
        />
        <div className="absolute right-[12%] top-[22%] h-80 w-80 animate-mist rounded-full bg-white/5 blur-3xl [animation-delay:1.2s]" />
      </motion.div>

      <motion.div
        style={{ y: textY }}
        initial={{ opacity: 0, y: 34 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85 }}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <motion.span
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="mb-6 block text-[11px] font-bold uppercase tracking-[0.45em]"
          style={{ color: collection.accent }}
        >
          {collection.eyebrow}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="font-display text-5xl font-black leading-none text-white md:text-8xl"
        >
          {collection.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.34, duration: 0.8 }}
          className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-white/65 md:text-lg"
        >
          {collection.description}
        </motion.p>

        <motion.a
          href="#collection-products"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.48, duration: 0.8 }}
          className="mt-9 inline-flex items-center gap-3 border px-8 py-4 text-[11px] font-bold uppercase tracking-[0.26em] text-white transition hover:bg-white hover:text-black"
          style={{ borderColor: collection.accent }}
        >
          Discover Collection <ArrowRight size={16} />
        </motion.a>
      </motion.div>
    </section>
  );
}

function IntroFilters({
  collection,
  sortOpen,
  setSortOpen,
  filterOpen,
  setFilterOpen,
}) {
  return (
    <section className="bg-[#0b0b0b] py-20">
      <div className="luxury-container">
        <div className="grid items-end gap-8 border-b border-white/10 pb-12 md:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.75 }}
            className="md:col-span-8"
          >
            <h2 className="font-display text-4xl font-bold text-white md:text-6xl">
              {collection.introTitle}
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-8 text-white/58 md:text-base">
              {collection.introText}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.75 }}
            className="flex justify-start gap-7 md:col-span-4 md:justify-end"
          >
            <DropdownButton
              label="Sort By"
              open={sortOpen}
              setOpen={setSortOpen}
              accent={collection.accent}
              icon={<ChevronDown size={15} />}
              items={["New Arrivals", "Price: Low to High", "Best Sellers"]}
            />

            <DropdownButton
              label="Filter"
              open={filterOpen}
              setOpen={setFilterOpen}
              accent={collection.accent}
              icon={<SlidersHorizontal size={15} />}
              items={["Fresh", "Sweet", "Woody", "Oud", "Evening"]}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function DropdownButton({ label, open, setOpen, icon, items, accent }) {
  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.25em] text-white/75 transition hover:text-white"
      >
        {label} {icon}
      </button>

      {open && (
        <div className="absolute right-0 top-full z-30 mt-4 w-56 border border-white/10 bg-[#151515] p-4 shadow-2xl backdrop-blur-xl">
          {items.map((item) => (
            <button
              key={item}
              className="block w-full px-3 py-3 text-left text-xs uppercase tracking-[0.18em] text-white/60 transition hover:text-white"
              style={{ "--hover": accent }}
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ProductGrid({ collection, products }) {
  const first = products.slice(0, 3);
  const second = products.slice(3);

  return (
    <section id="collection-products" className="bg-[#0b0b0b] pb-28">
      <div className="luxury-container">
        <div className="grid gap-x-8 gap-y-20 md:grid-cols-3">
          {first.map((product, index) => (
            <CollectionProductCard
              key={product.name}
              product={product}
              accent={collection.accent}
              index={index}
            />
          ))}

          <ArchitectureBlock collection={collection} />

          {second.map((product, index) => (
            <CollectionProductCard
              key={product.name}
              product={product}
              accent={collection.accent}
              index={index + 3}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function CollectionProductCard({ product, accent, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-110px" }}
      transition={{ duration: 0.72, delay: (index % 3) * 0.08 }}
      className="group cursor-pointer"
    >
      <div className="relative mb-7 aspect-[3/4] overflow-hidden bg-[#111]">
        <div
          className="absolute inset-0 opacity-0 transition duration-700 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle at 50% 35%, ${accent}22, transparent 45%)`,
          }}
        />

        <img
          src={product.image}
          alt={product.name}
          className="relative z-10 h-full w-full object-contain p-7 grayscale transition duration-1000 group-hover:scale-105 group-hover:grayscale-0"
          onError={(event) => {
            event.currentTarget.src = product.fallback;
            event.currentTarget.className =
              "h-full w-full object-cover grayscale transition duration-1000 group-hover:scale-105 group-hover:grayscale-0";
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        <div className="absolute bottom-5 left-5">
          <span
            className="border bg-black/70 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] backdrop-blur-xl"
            style={{ borderColor: `${accent}55`, color: accent }}
          >
            {product.tag}
          </span>
        </div>

        <button
          className="absolute right-4 top-4 rounded-full bg-black/50 p-3 text-white/70 opacity-0 backdrop-blur-xl transition duration-500 hover:text-white group-hover:opacity-100"
          style={{ color: accent }}
        >
          <Heart size={18} />
        </button>
      </div>

      <h3 className="font-display text-3xl font-bold text-white">
        {product.name}
      </h3>

      <p className="mt-2 text-xs uppercase tracking-[0.12em] text-white/45">
        {product.inspired}
      </p>

      <p className="mt-2 text-xs uppercase tracking-[0.18em] text-white/52">
        {product.notes}
      </p>

      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
        <span className="text-sm font-semibold" style={{ color: accent }}>
          {product.price}
        </span>

        <button
          className="border px-5 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition hover:text-black"
          style={{ borderColor: accent }}
          onMouseEnter={(event) => {
            event.currentTarget.style.background = accent;
          }}
          onMouseLeave={(event) => {
            event.currentTarget.style.background = "transparent";
          }}
        >
          Add to Bag
        </button>
      </div>
    </motion.article>
  );
}

function ArchitectureBlock({ collection }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-110px" }}
      transition={{ duration: 0.8 }}
      className="grid border border-white/5 bg-[#161616] md:col-span-3 md:grid-cols-2"
    >
      <div className="p-8 md:p-14 lg:p-16">
        <span
          className="mb-4 block text-[11px] font-bold uppercase tracking-[0.32em]"
          style={{ color: collection.accent }}
        >
          The Artisan’s Scale
        </span>

        <h2 className="font-display text-4xl font-bold leading-tight text-white md:text-6xl">
          {collection.architectureTitle}
        </h2>

        <div className="mt-10 space-y-8">
          {collection.stats.map((stat) => (
            <div key={stat.label}>
              <div className="mb-3 flex justify-between gap-5">
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/45">
                  {stat.label}
                </span>
                <span
                  className="text-[11px] font-bold uppercase tracking-[0.18em]"
                  style={{ color: collection.accent }}
                >
                  {stat.value}
                </span>
              </div>

              <div className="h-px w-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: stat.width }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="h-px"
                  style={{
                    background: collection.accent,
                    boxShadow: `0 0 18px ${collection.accent}66`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative min-h-[420px] overflow-hidden">
        <img
          src={collection.architectureImage}
          alt={collection.architectureTitle}
          className="h-full w-full object-cover grayscale brightness-50 transition duration-1000 hover:scale-105 hover:grayscale-0"
          onError={(event) => {
            event.currentTarget.src = collection.fallbackHero;
          }}
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="flex h-64 w-64 items-center justify-center rounded-full border text-center"
            style={{
              borderColor: `${collection.accent}44`,
              background: `radial-gradient(circle, ${collection.accent}22, transparent 70%)`,
            }}
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.35em] text-white">
              {collection.architectureText}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Newsletter({ collection }) {
  return (
    <section className="border-y border-white/10 bg-[#080808] py-24">
      <motion.div
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-3xl px-5 text-center"
      >
        <h2 className="font-display text-4xl font-bold text-white md:text-6xl">
          Join the Inner Circle
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/55 md:text-base">
          Be the first to experience seasonal drops, private blends and
          collection-only offers from Scents by Aamir.
        </p>

        <form className="mt-10 flex flex-col gap-4 md:flex-row">
          <input
            type="email"
            placeholder="concierge@scentsbyaamir.com"
            className="flex-1 border border-white/15 bg-transparent px-5 py-4 text-sm text-white outline-none placeholder:text-white/30"
            onFocus={(event) => {
              event.currentTarget.style.borderColor = collection.accent;
            }}
            onBlur={(event) => {
              event.currentTarget.style.borderColor = "rgba(255,255,255,.15)";
            }}
          />

          <button
            className="px-10 py-4 text-[11px] font-bold uppercase tracking-[0.25em] text-black transition hover:brightness-110"
            style={{ background: collection.accent }}
          >
            Subscribe
          </button>
        </form>
      </motion.div>
    </section>
  );
}