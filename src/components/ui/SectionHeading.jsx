import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7 }}
      className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
    >
      {eyebrow && (
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-luxury-gold">
          {eyebrow}
        </p>
      )}

      <h2 className="font-display text-4xl font-black leading-tight text-luxury-ivory md:text-6xl">
        {title}
      </h2>

      {text && (
        <p className="mt-5 text-base leading-8 text-luxury-muted md:text-lg">
          {text}
        </p>
      )}
    </motion.div>
  );
}