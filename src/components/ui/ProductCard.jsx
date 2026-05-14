import { Heart, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import Button from "./Button";

export default function ProductCard({ product }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55 }}
      className="group glass-panel shine-effect rounded-[2rem] p-5"
    >
      <div className="relative mb-5 flex h-72 items-center justify-center overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-white/8 to-white/[0.02]">
        <div className="absolute inset-x-10 bottom-8 h-24 rounded-full bg-luxury-gold/10 blur-3xl transition-all duration-500 group-hover:bg-luxury-gold/20" />

        <img
          src={product.image}
          alt={product.name}
          className="relative z-10 max-h-64 object-contain drop-shadow-2xl transition-all duration-500 group-hover:-translate-y-4 group-hover:scale-105"
          onError={(event) => {
            event.currentTarget.src =
              "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=80";
          }}
        />

        <button className="absolute right-4 top-4 rounded-full border border-white/10 bg-black/30 p-3 text-luxury-ivory backdrop-blur-xl transition hover:bg-luxury-gold hover:text-luxury-black">
          <Heart size={18} />
        </button>
      </div>

      <div>
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-luxury-gold">
          {product.inspiredBy}
        </p>

        <h3 className="mt-2 font-display text-3xl font-black text-luxury-ivory">
          {product.name}
        </h3>

        <p className="mt-2 min-h-12 text-sm leading-6 text-luxury-muted">
          {product.tagline}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {(product.notes || []).slice(0, 3).map((note) => (
            <span
              key={note}
              className="rounded-full border border-luxury-ivory/10 bg-white/[0.04] px-3 py-1 text-xs text-luxury-muted"
            >
              {note}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-xl font-extrabold text-luxury-ivory">
              {product.price}
            </p>
            <p className="text-sm text-luxury-muted line-through">
              {product.oldPrice}
            </p>
          </div>

          <Button className="px-4 py-3">
            <ShoppingBag size={16} />
          </Button>
        </div>
      </div>
    </motion.article>
  );
}