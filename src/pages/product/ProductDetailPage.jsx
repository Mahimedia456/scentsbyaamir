import { useMemo, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import { useCart } from "../../context/CartContext";
import { completeTheScent, productDetails } from "../../data/productDetails";

export default function ProductDetailPage() {
  const { slug } = useParams();
  const [viewerOpen, setViewerOpen] = useState(false);

  const product = useMemo(() => {
    return productDetails.find((item) => item.slug === slug) || productDetails[0];
  }, [slug]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#070707] text-white">
      <div className="noise-layer" />
      <Header />

      <FullscreenProductIntro
        product={product}
        onOpenViewer={() => setViewerOpen(true)}
      />

      <PurchaseExperience
        product={product}
        onOpenViewer={() => setViewerOpen(true)}
      />

      <CinematicNotesJourney product={product} />

      <PerformanceAndStory product={product} />

      <ReviewsSection product={product} />

      <RelatedProducts product={product} />

      <Footer />

      <AnimatePresence>
        {viewerOpen && (
          <Bottle360Modal
            product={product}
            onClose={() => setViewerOpen(false)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}

function FullscreenProductIntro({ product, onOpenViewer }) {
  const { scrollYProgress } = useScroll();

  const bgScale = useTransform(scrollYProgress, [0, 0.22], [1, 1.16]);
  const bottleY = useTransform(scrollYProgress, [0, 0.22], [0, 150]);
  const textY = useTransform(scrollYProgress, [0, 0.18], [0, -120]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  return (
    <section className="relative min-h-screen overflow-hidden">
      <motion.div style={{ scale: bgScale }} className="absolute inset-0">
        <img
          src={product.heroImage}
          alt={product.name}
          className="h-full w-full object-cover opacity-60"
          loading="eager"
          referrerPolicy="no-referrer"
          onError={(event) => {
            event.currentTarget.src = product.fallback;
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/40 to-[#070707]" />

        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at 50% 42%, ${product.accent}33, transparent 34%)`,
          }}
        />
      </motion.div>

      <FloatingAtmosphere accent={product.accent} />

      <motion.div
        style={{ y: bottleY }}
        onClick={onOpenViewer}
        className="group absolute inset-0 z-10 flex cursor-pointer items-center justify-center"
      >
        <div
          className="absolute h-[560px] w-[560px] rounded-full blur-3xl"
          style={{ background: `${product.accent}22` }}
        />

        <motion.img
          initial={{ opacity: 0, y: 75, scale: 0.88, rotate: -2 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
          transition={{ duration: 1.15, ease: "easeOut" }}
          src={product.image}
          alt={product.name}
          className="relative z-10 max-h-[72vh] w-[55vw] max-w-[620px] object-contain drop-shadow-[0_65px_140px_rgba(0,0,0,1)] transition duration-700 group-hover:scale-105"
          loading="eager"
          referrerPolicy="no-referrer"
          onError={(event) => {
            event.currentTarget.src = product.fallback;
            event.currentTarget.className =
              "relative z-10 h-[72vh] w-[55vw] max-w-[620px] object-cover opacity-75 transition duration-700 group-hover:scale-105";
          }}
        />

        <div className="absolute bottom-20 left-1/2 z-20 -translate-x-1/2 opacity-0 transition duration-500 group-hover:opacity-100">
          <div
            className="flex items-center gap-3 rounded-full border bg-black/65 px-6 py-3 backdrop-blur-xl"
            style={{ borderColor: `${product.accent}88` }}
          >
            <RotateCcw size={18} style={{ color: product.accent }} />
            <span className="text-xs font-bold uppercase tracking-[0.24em]">
              View 360° bottle
            </span>
          </div>
        </div>
      </motion.div>

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-20 flex min-h-screen flex-col items-center justify-end px-5 pb-24 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          className="mb-5 text-[11px] font-bold uppercase tracking-[0.42em]"
          style={{ color: product.accent }}
        >
          {product.type}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.15 }}
          className="font-display text-6xl font-black leading-none md:text-9xl"
        >
          {product.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.32 }}
          className="mx-auto mt-6 max-w-2xl font-display text-xl italic text-white/70 md:text-2xl"
        >
          {product.inspired}
        </motion.p>

        <div className="mt-9 text-[10px] font-bold uppercase tracking-[0.38em] text-white/40">
          Scroll to discover
        </div>
      </motion.div>
    </section>
  );
}

function PurchaseExperience({ product, onOpenViewer }) {
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  return (
    <section
      className={`relative overflow-hidden bg-gradient-to-br ${product.moodGradient} py-24`}
    >
      <div
        className="absolute inset-0 opacity-35"
        style={{
          background: `radial-gradient(circle at 78% 35%, ${product.accent}22, transparent 35%)`,
        }}
      />

      <div className="luxury-container relative z-10 grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, x: -80, scale: 0.94 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative flex min-h-[620px] items-center justify-center overflow-hidden border border-white/10 bg-black/35">
            <div
              className="absolute h-[420px] w-[420px] rounded-full blur-3xl"
              style={{ background: `${product.accent}25` }}
            />

            <div className="absolute bottom-20 h-24 w-96 rounded-full bg-black/80 blur-2xl" />

            <img
              src={product.image}
              alt={product.name}
              className="relative z-10 max-h-[560px] w-[72%] animate-float object-contain drop-shadow-[0_50px_100px_rgba(0,0,0,1)]"
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={(event) => {
                event.currentTarget.src = product.fallback;
              }}
            />
          </div>

          <button
            onClick={onOpenViewer}
            className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full border bg-black/65 px-6 py-3 backdrop-blur-xl transition hover:bg-white hover:text-black"
            style={{ borderColor: `${product.accent}77` }}
          >
            <RotateCcw size={17} />
            <span className="text-[11px] font-bold uppercase tracking-[0.22em]">
              Open 360°
            </span>
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="max-w-xl"
        >
          <p
            className="mb-5 text-[11px] font-bold uppercase tracking-[0.38em]"
            style={{ color: product.accent }}
          >
            Fragrance Launch
          </p>

          <h2 className="font-display text-5xl font-black leading-tight md:text-7xl">
            {product.quote}
          </h2>

          <p className="mt-7 text-sm leading-8 text-white/58 md:text-base">
            A premium scent experience built around opening, heart and dry-down.
            Designed to feel branded, memorable and cinematic from the first
            spray.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.24em]"
                style={{
                  borderColor: `${product.accent}66`,
                  color: product.accent,
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-10 font-display text-5xl font-bold">
            {product.price}
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center border border-white/15">
              <button
                onClick={() => setQty((value) => Math.max(1, value - 1))}
                className="p-4 text-white/65 transition hover:text-white"
              >
                <Minus size={16} />
              </button>

              <span className="min-w-12 text-center text-sm font-bold">
                {qty}
              </span>

              <button
                onClick={() => setQty((value) => value + 1)}
                className="p-4 text-white/65 transition hover:text-white"
              >
                <Plus size={16} />
              </button>
            </div>

            <button
              onClick={() => addToCart(product, qty)}
              className="flex-1 border px-7 py-4 text-[11px] font-bold uppercase tracking-[0.25em] text-white transition hover:text-black"
              style={{ borderColor: product.accent }}
              onMouseEnter={(event) => {
                event.currentTarget.style.background = product.accent;
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.background = "transparent";
              }}
            >
              Add to Cart
            </button>

            <button
              className="border p-4 text-white transition hover:text-black"
              style={{ borderColor: `${product.accent}66` }}
              onMouseEnter={(event) => {
                event.currentTarget.style.background = product.accent;
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.background = "transparent";
              }}
            >
              <Heart size={20} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CinematicNotesJourney({ product }) {
  const noteCards = [
    {
      key: "top",
      label: "Top Notes",
      notes: product.notes.top,
      ...product.noteVisuals.top,
    },
    {
      key: "heart",
      label: "Heart Notes",
      notes: product.notes.heart,
      ...product.noteVisuals.heart,
    },
    {
      key: "base",
      label: "Base Notes",
      notes: product.notes.base,
      ...product.noteVisuals.base,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#0b0b0b] py-28">
      <div
        className="absolute inset-0 opacity-45"
        style={{
          background: `radial-gradient(circle at 50% 10%, ${product.accent}1f, transparent 35%)`,
        }}
      />

      <div className="luxury-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-24 max-w-4xl text-center"
        >
          <p
            className="mb-5 text-[11px] font-bold uppercase tracking-[0.38em]"
            style={{ color: product.accent }}
          >
            Olfactory Pyramid
          </p>

          <h2 className="font-display text-5xl font-black leading-tight md:text-7xl">
            The fragrance moves in three acts.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/55 md:text-base">
            Scroll through the ingredients and watch the fragrance unfold from
            the first bright impression to the final lasting trail.
          </p>
        </motion.div>

        <div className="space-y-28">
          {noteCards.map((card, index) => (
            <NoteStage
              key={card.key}
              card={card}
              product={product}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function NoteStage({ card, product, index }) {
  const reverse = index === 1;
  const center = index === 2;

  return (
    <motion.article
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-140px" }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      className={`grid items-center gap-10 ${
        center ? "lg:grid-cols-[0.8fr_1.2fr_0.8fr]" : "lg:grid-cols-2"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, x: reverse ? 90 : -90, rotate: reverse ? 3 : -3 }}
        whileInView={{ opacity: 1, x: 0, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.95, ease: "easeOut" }}
        className={`${reverse ? "lg:order-2" : ""}`}
      >
        <div className="group relative min-h-[520px] overflow-hidden border border-white/10 bg-black">
          <img
            src={card.image}
            alt={card.label}
            className="absolute inset-0 h-full w-full object-cover opacity-80 grayscale transition duration-1000 group-hover:scale-110 group-hover:grayscale-0"
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={(event) => {
              event.currentTarget.src =
                "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1200&q=90";
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

          <div
            className="absolute inset-0 opacity-0 transition duration-700 group-hover:opacity-100"
            style={{
              background: `radial-gradient(circle at center, ${product.accent}26, transparent 46%)`,
            }}
          />

          <motion.div
            animate={{
              y: [0, -18, 0],
              opacity: [0.45, 0.9, 0.45],
            }}
            transition={{ duration: 4, repeat: Infinity, delay: index * 0.4 }}
            className="absolute bottom-8 left-8 rounded-full border bg-black/55 px-5 py-3 backdrop-blur-xl"
            style={{ borderColor: `${product.accent}66`, color: product.accent }}
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.28em]">
              {card.label}
            </span>
          </motion.div>

          <FloatingNoteWords notes={card.notes} accent={product.accent} />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: reverse ? -70 : 70 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.85, ease: "easeOut" }}
        className={center ? "text-center" : ""}
      >
        <p
          className="mb-5 text-[11px] font-bold uppercase tracking-[0.38em]"
          style={{ color: product.accent }}
        >
          Act {index + 1}
        </p>

        <h3 className="font-display text-5xl font-black leading-tight md:text-7xl">
          {card.title}
        </h3>

        <p className="mt-7 max-w-xl text-sm leading-8 text-white/58 md:text-base">
          {card.copy}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {card.notes.map((note) => (
            <span
              key={note}
              className="rounded-full border bg-white/[0.03] px-5 py-3 text-sm text-white/75"
              style={{ borderColor: `${product.accent}44` }}
            >
              {note}
            </span>
          ))}
        </div>
      </motion.div>

      {center && (
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85 }}
          className="hidden lg:flex"
        >
          <div
            className="flex h-72 w-72 items-center justify-center rounded-full border text-center"
            style={{
              borderColor: `${product.accent}44`,
              background: `radial-gradient(circle, ${product.accent}1f, transparent 70%)`,
            }}
          >
            <div>
              <Sparkles
                className="mx-auto mb-4"
                size={34}
                style={{ color: product.accent }}
              />
              <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-white/70">
                Signature Dry Down
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </motion.article>
  );
}

function FloatingNoteWords({ notes, accent }) {
  return (
    <div className="pointer-events-none absolute inset-0">
      {notes.map((note, index) => (
        <motion.span
          key={note}
          animate={{
            y: [0, -18, 0],
            opacity: [0.3, 0.85, 0.3],
          }}
          transition={{
            duration: 4 + index,
            repeat: Infinity,
            delay: index * 0.5,
          }}
          className="absolute rounded-full border bg-black/50 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] backdrop-blur-xl"
          style={{
            color: accent,
            borderColor: `${accent}55`,
            left: `${14 + index * 22}%`,
            top: `${18 + index * 18}%`,
          }}
        >
          {note}
        </motion.span>
      ))}
    </div>
  );
}

function PerformanceAndStory({ product }) {
  return (
    <section className="relative overflow-hidden bg-[#101010] py-28">
      <div
        className="absolute inset-0 opacity-25"
        style={{
          background: `radial-gradient(circle at 70% 45%, ${product.accent}20, transparent 38%)`,
        }}
      />

      <div className="luxury-container relative z-10 grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.85 }}
          className="border border-white/10 bg-[#080808] p-8 md:p-12"
        >
          <p
            className="mb-5 text-[11px] font-bold uppercase tracking-[0.35em]"
            style={{ color: product.accent }}
          >
            Performance
          </p>

          <h2 className="font-display text-4xl font-black md:text-6xl">
            Built to last.
          </h2>

          <div className="mt-12 space-y-11">
            {product.performance.map((item, index) => (
              <PerformanceBar
                key={item.label}
                item={item}
                accent={product.accent}
                delay={index * 0.12}
              />
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.85 }}
          className="flex flex-col justify-center"
        >
          <p
            className="mb-5 text-[11px] font-bold uppercase tracking-[0.35em]"
            style={{ color: product.accent }}
          >
            The Craft
          </p>

          <h2 className="font-display text-5xl font-black leading-tight md:text-7xl">
            {product.storyTitle}
          </h2>

          <div className="mt-8 space-y-6 text-sm leading-8 text-white/58 md:text-base">
            {product.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function PerformanceBar({ item, accent, delay }) {
  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h4
          className="text-[11px] font-bold uppercase tracking-[0.3em]"
          style={{ color: accent }}
        >
          {item.label}
        </h4>
      </div>

      <div className="relative h-px w-full bg-white/12">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: item.width }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay }}
          className="absolute left-0 top-0 h-px"
          style={{
            background: accent,
            boxShadow: `0 0 18px ${accent}66`,
          }}
        />
      </div>

      <div className="mt-4 flex justify-between text-[10px] font-bold uppercase tracking-[0.22em]">
        <span className="text-white/38">{item.start}</span>
        <span className="text-white">{item.end}</span>
      </div>
    </div>
  );
}

function ReviewsSection({ product }) {
  return (
    <section className="bg-[#080808] py-24">
      <div className="luxury-container">
        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-4xl font-bold md:text-5xl">
              Customer Impressions
            </h2>
            <p className="mt-2 text-sm text-white/50">
              Voices of the discerning.
            </p>
          </div>

          <button
            className="w-fit text-[11px] font-bold uppercase tracking-[0.28em] transition hover:underline"
            style={{ color: product.accent }}
          >
            Write a Review
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {product.reviews.map((review, index) => (
            <motion.article
              key={review.name}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: index * 0.08 }}
              className="border border-white/5 bg-[#181818] p-7"
            >
              <div className="mb-5 flex gap-1" style={{ color: product.accent }}>
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star
                    key={starIndex}
                    size={15}
                    fill={starIndex < review.rating ? product.accent : "none"}
                  />
                ))}
              </div>

              <p className="text-sm italic leading-7 text-white/82">
                “{review.text}”
              </p>

              <p className="mt-7 text-xs uppercase tracking-[0.22em] text-white/45">
                — {review.name}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function RelatedProducts({ product }) {
  return (
    <section className="bg-[#101010] py-24">
      <div className="luxury-container">
        <div className="mb-14 flex items-end justify-between gap-5">
          <div>
            <p
              className="mb-4 text-[11px] font-bold uppercase tracking-[0.35em]"
              style={{ color: product.accent }}
            >
              Related
            </p>

            <h2 className="font-display text-4xl font-bold md:text-5xl">
              Complete the Scent
            </h2>
          </div>

          <a
            href="/collection"
            className="hidden items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-white/45 transition hover:text-white md:flex"
          >
            View Collection <ArrowRight size={14} />
          </a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {completeTheScent.map((item, index) => (
            <motion.a
              href={`/product/${item.slug}`}
              key={item.name}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-110px" }}
              transition={{ duration: 0.65, delay: index * 0.07 }}
              className="group cursor-pointer"
            >
              <div className="mb-5 aspect-[3/4] overflow-hidden bg-[#151515]">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-contain p-7 transition duration-700 group-hover:scale-110"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={(event) => {
                    event.currentTarget.src = item.fallback;
                    event.currentTarget.className =
                      "h-full w-full object-cover transition duration-700 group-hover:scale-110";
                  }}
                />
              </div>

              <h3
                className="text-[11px] font-bold uppercase tracking-[0.24em]"
                style={{ color: product.accent }}
              >
                {item.name}
              </h3>

              <p className="mt-2 text-sm text-white">{item.price}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Bottle360Modal({ product, onClose }) {
  const { addToCart } = useCart();
  const [rotate, setRotate] = useState(0);
  const dragRef = useRef({ active: false, startX: 0, startRotate: 0 });

  function onPointerDown(event) {
    dragRef.current = {
      active: true,
      startX: event.clientX,
      startRotate: rotate,
    };
  }

  function onPointerMove(event) {
    if (!dragRef.current.active) return;

    const delta = event.clientX - dragRef.current.startX;
    setRotate(dragRef.current.startRotate + delta * 0.55);
  }

  function stopDrag() {
    dragRef.current.active = false;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onPointerMove={onPointerMove}
      onPointerUp={stopDrag}
      onPointerLeave={stopDrag}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-5 backdrop-blur-2xl"
    >
      <motion.div
        initial={{ scale: 0.92, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.92, y: 40 }}
        className="relative grid w-full max-w-6xl overflow-hidden border border-white/10 bg-[#101010] md:grid-cols-[1.15fr_0.85fr]"
      >
        <button
          onClick={onClose}
          className="absolute right-5 top-5 z-20 rounded-full border border-white/15 bg-black/50 p-3 text-white backdrop-blur-xl transition hover:bg-white hover:text-black"
        >
          <X size={20} />
        </button>

        <div
          onPointerDown={onPointerDown}
          className="relative flex min-h-[620px] cursor-grab items-center justify-center overflow-hidden bg-black active:cursor-grabbing"
        >
          <div
            className="absolute h-[460px] w-[460px] rounded-full blur-3xl"
            style={{ background: `${product.accent}25` }}
          />

          <motion.img
            src={product.image}
            alt={product.name}
            className="relative z-10 max-h-[540px] w-[70%] object-contain drop-shadow-[0_45px_90px_rgba(0,0,0,1)]"
            animate={{ rotateY: rotate }}
            transition={{ type: "spring", stiffness: 90, damping: 18 }}
            style={{
              transformStyle: "preserve-3d",
              perspective: 1200,
            }}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={(event) => {
              event.currentTarget.src = product.fallback;
            }}
          />

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-white/55">
              Drag left or right to rotate
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center p-8 md:p-12">
          <p
            className="mb-4 text-[11px] font-bold uppercase tracking-[0.34em]"
            style={{ color: product.accent }}
          >
            3D / 360 Preview
          </p>

          <h3 className="font-display text-5xl font-bold">{product.name}</h3>

          <p className="mt-5 text-sm leading-7 text-white/55">
            This is a premium interactive 360 preview. Later real GLB models or
            24-frame product photography can be connected.
          </p>

          <div className="mt-8 flex gap-3">
            <button
              onClick={() => setRotate((value) => value - 45)}
              className="border border-white/15 px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:border-white"
            >
              Left
            </button>

            <button
              onClick={() => setRotate((value) => value + 45)}
              className="border px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:text-black"
              style={{ borderColor: product.accent }}
              onMouseEnter={(event) => {
                event.currentTarget.style.background = product.accent;
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.background = "transparent";
              }}
            >
              Rotate
            </button>
          </div>

          <button
            onClick={() => addToCart(product, 1)}
            className="mt-9 flex items-center justify-center gap-3 border px-7 py-4 text-xs font-bold uppercase tracking-[0.24em] text-white transition hover:text-black"
            style={{ borderColor: product.accent }}
            onMouseEnter={(event) => {
              event.currentTarget.style.background = product.accent;
            }}
            onMouseLeave={(event) => {
              event.currentTarget.style.background = "transparent";
            }}
          >
            <ShoppingBag size={17} />
            Add to Cart
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function FloatingAtmosphere({ accent }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
      <motion.div
        animate={{ x: [-60, 60], y: [20, -20], opacity: [0.18, 0.45, 0.18] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[8%] top-[18%] h-96 w-96 rounded-full bg-white/5 blur-3xl"
      />

      <motion.div
        animate={{ x: [70, -70], y: [-20, 20], opacity: [0.16, 0.5, 0.16] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[12%] top-[22%] h-[430px] w-[430px] rounded-full blur-3xl"
        style={{ background: `${accent}20` }}
      />
    </div>
  );
}