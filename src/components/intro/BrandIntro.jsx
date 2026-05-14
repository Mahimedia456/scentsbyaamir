import { AnimatePresence, motion } from "framer-motion";
import { Droplets, FlaskConical, Sparkles } from "lucide-react";
import logo from "../../assets/logo.png";

const ingredients = [
  "Saffron",
  "Oud",
  "Amber",
  "Jasmine",
  "Cedar",
  "Musk",
  "Bergamot",
  "Vanilla",
];

export default function BrandIntro({ show, onFinish }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="fixed inset-0 z-[999] flex items-center justify-center overflow-hidden bg-[#050505]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(212,175,55,0.18),transparent_32%),linear-gradient(to_bottom,#050505,#0b0b0b)]" />

          <div className="absolute inset-0 opacity-[0.05]">
            <div className="h-full w-full bg-[linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] bg-[size:42px_42px]" />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0, 0.75, 0.35], scale: [0.8, 1.15, 1.45] }}
            transition={{ duration: 3.4, ease: "easeOut" }}
            className="absolute h-[520px] w-[520px] rounded-full border border-[#d4af37]/15"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: [0, 1, 0], scale: [0.6, 1.25, 1.8] }}
            transition={{ duration: 3.2, ease: "easeOut", delay: 0.25 }}
            className="absolute h-[340px] w-[340px] rounded-full bg-[#d4af37]/10 blur-3xl"
          />

          <FloatingIngredients />

          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative z-10 flex w-full max-w-3xl flex-col items-center px-6 text-center"
          >
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15 }}
              className="mb-10 flex items-center gap-8 text-[#d4af37]"
            >
              <motion.div
                animate={{ y: [0, -10, 0], opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 2.2, repeat: Infinity }}
              >
                <FlaskConical size={28} />
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0], opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 2.2, repeat: Infinity, delay: 0.35 }}
              >
                <Droplets size={28} />
              </motion.div>

              <motion.div
                animate={{ y: [0, -10, 0], opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 2.2, repeat: Infinity, delay: 0.7 }}
              >
                <Sparkles size={28} />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.86, filter: "blur(12px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.1, delay: 0.45, ease: "easeOut" }}
              className="relative"
            >
              <motion.div
                animate={{
                  opacity: [0.15, 0.5, 0.15],
                  scale: [1, 1.08, 1],
                }}
                transition={{ duration: 2.4, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-[#d4af37]/20 blur-3xl"
              />

              <img
                src={logo}
                alt="Scents by Aamir"
                className="relative z-10 mx-auto h-20 w-auto object-contain md:h-28"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 1 }}
              className="mt-8 text-[11px] font-bold uppercase tracking-[0.45em] text-[#d4af37]"
            >
              Crafting Invisible Identity
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 1.2 }}
              className="mt-5 font-display text-4xl font-black italic leading-tight text-white md:text-6xl"
            >
              Luxury Inspired Fragrances
            </motion.h1>

            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 260, opacity: 1 }}
              transition={{ duration: 1.2, delay: 1.55 }}
              className="mt-9 h-px bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"
            />

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.85, duration: 0.5 }}
              onAnimationComplete={() => {
                window.setTimeout(onFinish, 1100);
              }}
              className="mt-7 text-xs uppercase tracking-[0.3em] text-white/35"
            >
              Preparing the experience
            </motion.div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 2.3, delay: 1.75, ease: "easeInOut" }}
              className="mt-5 h-[2px] w-64 origin-left bg-[#d4af37]"
            />
          </motion.div>

          <MistLayer />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function FloatingIngredients() {
  return (
    <div className="pointer-events-none absolute inset-0">
      {ingredients.map((item, index) => (
        <motion.span
          key={item}
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{
            opacity: [0, 0.65, 0.25],
            y: [30, -30, -70],
            scale: [0.9, 1, 0.95],
          }}
          transition={{
            duration: 3.2,
            delay: 0.25 + index * 0.15,
            repeat: Infinity,
            repeatDelay: 1.2,
          }}
          className="absolute rounded-full border border-[#d4af37]/20 bg-black/35 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#d4af37]/80 backdrop-blur-xl"
          style={{
            left: `${8 + ((index * 13) % 78)}%`,
            top: `${18 + ((index * 17) % 62)}%`,
          }}
        >
          {item}
        </motion.span>
      ))}
    </div>
  );
}

function MistLayer() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        animate={{ x: [-80, 80], y: [20, -20], opacity: [0.15, 0.45, 0.15] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[5%] top-[20%] h-96 w-96 rounded-full bg-white/5 blur-3xl"
      />

      <motion.div
        animate={{ x: [80, -80], y: [-20, 20], opacity: [0.18, 0.5, 0.18] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[8%] top-[25%] h-[420px] w-[420px] rounded-full bg-[#d4af37]/10 blur-3xl"
      />

      <motion.div
        animate={{ x: [-40, 60], y: [20, -30], opacity: [0.12, 0.35, 0.12] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[10%] left-[38%] h-96 w-96 rounded-full bg-[#7a4b21]/10 blur-3xl"
      />
    </div>
  );
}