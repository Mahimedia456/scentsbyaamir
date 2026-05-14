import {
  ArrowRight,
  FlaskConical,
  Heart,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

const products = [
  {
    name: "Aventus Spirit",
    inspired: "Inspired by Creed Aventus",
    mood: "Fresh pineapple, smoky woods and confident masculinity.",
    price: "Rs. 2,450",
    image: "/images/products/aventus-spirit.png",
    fallback:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=80",
    bg: "from-[#07140f] via-[#080808] to-black",
    glow: "rgba(212,175,55,0.22)",
    notes: ["Pineapple", "Bergamot", "Birch", "Musk"],
  },
  {
    name: "Night Rider",
    inspired: "Inspired by Bleu de Chanel",
    mood: "Blue citrus freshness with clean woods and elegant all-season depth.",
    price: "Rs. 2,250",
    image: "/images/products/night-rider.png",
    fallback:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=80",
    bg: "from-[#061525] via-[#070707] to-black",
    glow: "rgba(91,153,255,0.22)",
    notes: ["Grapefruit", "Mint", "Cedar", "Amber"],
  },
  {
    name: "Dark Seduction",
    inspired: "Inspired by Black Opium",
    mood: "Coffee, vanilla and warm florals made for night confidence.",
    price: "Rs. 2,350",
    image: "/images/products/dark-seduction.png",
    fallback:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=80",
    bg: "from-[#2a070d] via-[#080808] to-black",
    glow: "rgba(190,45,80,0.22)",
    notes: ["Coffee", "Vanilla", "Jasmine", "Patchouli"],
  },
];

const categories = [
  {
    title: "Men’s Prive",
    text: "Oud, leather, citrus and smoked woods.",
    image:
      "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=1000&q=80",
    large: true,
  },
  {
    title: "Women’s Bloom",
    text: "Sweet florals, vanilla, rose and white musk.",
    image:
      "https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Summer Vitality",
    text: "Fresh citrus and aquatic daily wear.",
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Unisex Edit",
    text: "Balanced amber, musk and woods.",
    image:
      "https://images.unsplash.com/photo-1619994403073-2cec844b8e63?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Winter Warmth",
    text: "Dark amber, oud, coffee and spice.",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=80",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">
      <div className="noise-layer" />
      <Header />

      <Hero />
      <BrandStrip />
      <CategoryBento />
      <SignatureShowcase />
      <NewArrivals />
      <CraftSection />
      <Newsletter />
      <Footer />
    </main>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const bottleY = useTransform(scrollY, [0, 650], [0, 110]);
  const bottleX = useTransform(scrollY, [0, 650], [0, 80]);
  const textY = useTransform(scrollY, [0, 650], [0, -60]);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pt-28">
      <div className="absolute inset-0">
        <img
          src="/images/hero/perfume-hero.jpg"
          alt="Scents by Aamir luxury perfume"
          className="h-full w-full scale-105 object-cover opacity-45"
          onError={(event) => {
            event.currentTarget.src =
              "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1600&q=90";
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(212,175,55,0.20),transparent_30%),linear-gradient(to_bottom,rgba(0,0,0,0.25),#080808_92%)]" />
      </div>

      <SmokeLayer />

      <motion.div
        style={{ y: textY }}
        className="relative z-10 mx-auto max-w-5xl text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 text-[11px] font-bold uppercase tracking-[0.48em] text-[#d4af37]"
        >
          The Art of Olfaction
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12 }}
          className="font-display text-5xl font-black italic leading-[0.95] text-white md:text-8xl"
        >
          Unveil Your <br />
          Invisible Identity
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25 }}
          className="mx-auto mt-7 max-w-2xl text-base leading-8 text-white/65 md:text-lg"
        >
          Premium inspired fragrances with cinematic presence, strong character
          and long-lasting impression.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.38 }}
          className="mt-9 flex flex-col justify-center gap-4 sm:flex-row"
        >
          <LuxuryButton>Shop Collection</LuxuryButton>
          <LuxuryButton variant="outline">Find Your Scent</LuxuryButton>
        </motion.div>
      </motion.div>

      <motion.div
        style={{ y: bottleY, x: bottleX }}
        className="pointer-events-none absolute bottom-4 right-0 z-[9] hidden w-[38vw] max-w-[560px] md:block"
      >
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d4af37]/10 blur-3xl" />
        <img
          src="/images/products/aventus-spirit.png"
          alt=""
          className="relative z-10 w-full animate-float object-contain opacity-90 drop-shadow-[0_45px_90px_rgba(0,0,0,0.9)]"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      </motion.div>

      <div className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 text-[10px] font-bold uppercase tracking-[0.35em] text-white/35 md:block">
        Scroll
      </div>
    </section>
  );
}

function BrandStrip() {
  return (
    <section className="border-y border-[#d4af37]/10 bg-black py-9">
      <div className="luxury-container flex flex-wrap items-center justify-center gap-10 opacity-45 grayscale transition hover:opacity-80 hover:grayscale-0 md:justify-between">
        {["VOGUE", "GQ", "Harper’s BAZAAR", "ELLE", "Esquire"].map((item) => (
          <span
            key={item}
            className="font-display text-xl italic tracking-wider text-white md:text-2xl"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}

function CategoryBento() {
  return (
    <section className="bg-[#0b0b0b] py-24">
      <div className="luxury-container">
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.38em] text-[#d4af37]">
            Collections
          </p>
          <h2 className="font-display text-4xl font-bold text-white md:text-6xl">
            Choose the mood before the fragrance.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-12">
          {categories.map((category, index) => (
            <motion.a
              key={category.title}
              href="#"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.75, delay: index * 0.06 }}
              className={`group relative overflow-hidden border border-white/5 bg-black ${
                category.large
                  ? "min-h-[560px] md:col-span-7"
                  : index === 1
                    ? "min-h-[560px] md:col-span-5"
                    : "min-h-[360px] md:col-span-4"
              }`}
            >
              <img
                src={category.image}
                alt={category.title}
                className="absolute inset-0 h-full w-full object-cover opacity-65 transition duration-1000 group-hover:scale-110 group-hover:opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 md:p-10">
                <h3 className="font-display text-3xl font-bold text-white md:text-5xl">
                  {category.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-white/65">
                  {category.text}
                </p>
                <div className="mt-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.28em] text-[#d4af37]">
                  Explore <ArrowRight size={16} />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function SignatureShowcase() {
  return (
    <section>
      {products.map((product, index) => (
        <section
          key={product.name}
          className={`relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br ${product.bg}`}
        >
          <SmokeLayer />

          <div className="luxury-container relative z-10 grid items-center gap-12 py-24 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-150px" }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className={index % 2 === 1 ? "lg:order-2" : ""}
            >
              <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.42em] text-[#d4af37]">
                Signature Scent
              </p>

              <h2 className="font-display text-5xl font-black italic leading-[0.95] text-white md:text-7xl">
                {product.name}
              </h2>

              <p className="mt-4 text-xs font-bold uppercase tracking-[0.28em] text-[#d4af37]">
                {product.inspired}
              </p>

              <p className="mt-7 max-w-xl text-lg leading-9 text-white/65">
                {product.mood}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {product.notes.map((note) => (
                  <span
                    key={note}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/70 backdrop-blur-xl"
                  >
                    {note}
                  </span>
                ))}
              </div>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <LuxuryButton>View Fragrance</LuxuryButton>
                <LuxuryButton variant="outline">View 360°</LuxuryButton>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: index % 2 === 0 ? 90 : -90, scale: 0.92 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-150px" }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative flex min-h-[520px] items-center justify-center"
            >
              <div
                className="absolute h-[420px] w-[420px] rounded-full blur-3xl"
                style={{ background: product.glow }}
              />
              <div className="absolute bottom-16 h-28 w-80 rounded-full bg-black/65 blur-2xl" />

              <img
                src={product.image}
                alt={product.name}
                className="relative z-10 max-h-[560px] animate-float object-contain drop-shadow-[0_45px_90px_rgba(0,0,0,0.9)] transition duration-700 hover:scale-105"
                onError={(event) => {
                  event.currentTarget.src = product.fallback;
                }}
              />
            </motion.div>
          </div>
        </section>
      ))}
    </section>
  );
}

function NewArrivals() {
  return (
    <section className="bg-[#0b0b0b] py-24">
      <div className="luxury-container">
        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.38em] text-[#d4af37]">
              The Latest
            </p>
            <h2 className="font-display text-4xl font-bold text-white md:text-6xl">
              New Arrivals
            </h2>
          </div>

          <a
            href="/shop"
            className="w-fit border-b border-white/35 pb-1 text-xs font-bold uppercase tracking-[0.22em] text-white/70 transition hover:border-[#d4af37] hover:text-[#d4af37]"
          >
            View all products
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {products.map((product, index) => (
            <motion.article
              key={product.name}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.7, delay: index * 0.08 }}
              className="group"
            >
              <div className="relative mb-7 aspect-[3/4] overflow-hidden border border-white/5 bg-black">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(212,175,55,0.16),transparent_42%)]" />
                <img
                  src={product.image}
                  alt={product.name}
                  className="relative z-10 h-full w-full object-contain p-8 transition duration-700 group-hover:scale-105"
                  onError={(event) => {
                    event.currentTarget.src = product.fallback;
                  }}
                />
                <button className="absolute bottom-5 left-5 right-5 translate-y-5 border border-[#d4af37] bg-black/65 py-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#d4af37] opacity-0 backdrop-blur-xl transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  Quick Add
                </button>
                <button className="absolute right-4 top-4 rounded-full bg-black/50 p-3 text-white/70 backdrop-blur-xl transition hover:text-[#d4af37]">
                  <Heart size={18} />
                </button>
              </div>

              <h3 className="font-display text-3xl font-bold text-white">
                {product.name}
              </h3>
              <p className="mt-2 text-sm text-white/50">{product.inspired}</p>
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.25em] text-[#d4af37]">
                {product.price}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CraftSection() {
  return (
    <section className="overflow-hidden bg-[#101010] py-24">
      <div className="luxury-container grid items-center gap-14 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -70 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.85 }}
          className="relative"
        >
          <img
            src="/images/brand/how-we-make-it.jpg"
            alt="Perfume craft"
            className="aspect-[4/5] w-full border border-[#d4af37]/15 object-cover"
            onError={(event) => {
              event.currentTarget.src =
                "https://images.unsplash.com/photo-1619994403073-2cec844b8e63?auto=format&fit=crop&w=1000&q=90";
            }}
          />

          <div className="absolute -bottom-8 -right-8 hidden h-56 w-56 border border-[#d4af37] bg-[#101010] p-7 md:block">
            <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.20),transparent_65%)] text-center">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#d4af37]">
                Premium
              </span>
              <span className="mt-2 font-display text-2xl italic text-white">
                Blended Oils
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 70 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.85 }}
        >
          <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.42em] text-[#d4af37]">
            Our Philosophy
          </p>
          <h2 className="font-display text-4xl font-bold italic leading-tight text-white md:text-6xl">
            The craft behind the impression.
          </h2>
          <p className="mt-7 text-lg leading-9 text-white/60">
            A scent is more than fragrance. It is the memory people attach to
            you. Every Scents by Aamir perfume is shaped around mood, notes,
            confidence and lasting presence.
          </p>

          <div className="mt-10 space-y-6">
            <CraftItem
              icon={<FlaskConical size={22} />}
              title="Balanced Composition"
              text="Each fragrance is structured around top, heart and base notes."
            />
            <CraftItem
              icon={<Sparkles size={22} />}
              title="Long Lasting Identity"
              text="Built for daily wear, evening moments and memorable presence."
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section className="bg-[#171717] py-24">
      <div className="mx-auto max-w-2xl px-5 text-center">
        <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.42em] text-[#d4af37]">
          Join the Circle
        </p>
        <h2 className="font-display text-4xl font-bold italic text-white md:text-6xl">
          Privileged Access
        </h2>
        <p className="mt-6 text-base leading-8 text-white/55">
          Receive early access to limited edition drops, scent recommendations
          and exclusive Scents by Aamir offers.
        </p>

        <form className="mt-10 flex flex-col gap-4 sm:flex-row">
          <input
            type="email"
            placeholder="Your email address"
            className="flex-1 border border-white/15 bg-black/30 px-5 py-4 text-sm text-white outline-none placeholder:text-white/35 focus:border-[#d4af37]"
          />
          <button className="border border-[#d4af37] px-8 py-4 text-xs font-bold uppercase tracking-[0.25em] text-[#d4af37] transition hover:bg-[#d4af37] hover:text-black">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}

function CraftItem({ icon, title, text }) {
  return (
    <div className="flex gap-5 border-b border-white/10 pb-5">
      <div className="text-[#d4af37]">{icon}</div>
      <div>
        <h4 className="text-xs font-bold uppercase tracking-[0.28em] text-white">
          {title}
        </h4>
        <p className="mt-2 text-sm leading-6 text-white/50">{text}</p>
      </div>
    </div>
  );
}

function LuxuryButton({ children, variant = "gold" }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 px-8 py-4 text-[11px] font-bold uppercase tracking-[0.25em] transition duration-500 ${
        variant === "gold"
          ? "border border-[#d4af37] bg-[#d4af37] text-black hover:bg-transparent hover:text-[#d4af37]"
          : "border border-white/25 text-white hover:border-[#d4af37] hover:text-[#d4af37]"
      }`}
    >
      {children}
      {variant === "gold" && <ShoppingBag size={16} />}
    </button>
  );
}

function SmokeLayer() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-[8%] top-[18%] h-72 w-72 animate-mist rounded-full bg-white/5 blur-3xl" />
      <div className="absolute right-[15%] top-[20%] h-96 w-96 animate-mist rounded-full bg-[#d4af37]/10 blur-3xl [animation-delay:1.4s]" />
      <div className="absolute bottom-[10%] left-[30%] h-80 w-80 animate-mist rounded-full bg-[#7a4b21]/10 blur-3xl [animation-delay:2.5s]" />
    </div>
  );
}