import { useMemo, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { productDetails } from "../data/productDetails";

const questions = [
  {
    key: "gender",
    title: "Who is the fragrance for?",
    options: ["Men", "Women", "Unisex"],
  },
  {
    key: "mood",
    title: "Choose your scent mood",
    options: ["Fresh", "Sweet", "Woody", "Oud", "Evening"],
  },
  {
    key: "season",
    title: "When will you wear it?",
    options: ["Summer", "Winter", "Office", "Night", "All Season"],
  },
];

export default function ScentFinderPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const completed = step >= questions.length;

  const recommendations = useMemo(() => {
    const mood = String(answers.mood || "").toLowerCase();
    const season = String(answers.season || "").toLowerCase();

    return productDetails
      .map((product) => {
        const text = [
          product.name,
          product.inspired,
          product.quote,
          product.tags.join(" "),
          product.accordChips.join(" "),
        ]
          .join(" ")
          .toLowerCase();

        let score = 0;
        if (text.includes(mood)) score += 3;
        if (text.includes(season)) score += 2;
        if (answers.gender === "Women" && text.includes("sweet")) score += 1;
        if (answers.gender === "Men" && text.includes("masculine")) score += 1;
        if (answers.gender === "Unisex" && text.includes("amber")) score += 1;

        return { ...product, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }, [answers]);

  function choose(value) {
    const question = questions[step];
    setAnswers((current) => ({ ...current, [question.key]: value }));
    setStep((current) => current + 1);
  }

  function restart() {
    setStep(0);
    setAnswers({});
  }

  return (
    <main className="min-h-screen bg-[#0b0b0b] text-white">
      <Header />

      <section className="relative flex min-h-screen items-center overflow-hidden px-5 pt-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(212,175,55,0.16),transparent_34%),linear-gradient(to_bottom,#080808,#0b0b0b)]" />

        <div className="luxury-container relative z-10">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.4em] text-[#d4af37]">
              Scent Finder
            </p>

            <h1 className="font-display text-5xl font-black md:text-8xl">
              Find Your Signature Scent
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/55 md:text-base">
              Answer three simple questions and get curated Scents by Aamir
              recommendations.
            </p>
          </div>

          {!completed ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mx-auto mt-16 max-w-5xl border border-white/10 bg-[#111] p-7 md:p-10"
            >
              <div className="mb-8 flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#d4af37]">
                  Step {step + 1} / {questions.length}
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-white/35">
                  {questions[step].key}
                </p>
              </div>

              <h2 className="font-display text-4xl font-bold md:text-5xl">
                {questions[step].title}
              </h2>

              <div className="mt-10 grid gap-4 md:grid-cols-3">
                {questions[step].options.map((option) => (
                  <button
                    key={option}
                    onClick={() => choose(option)}
                    className="group min-h-40 border border-white/10 bg-black/25 p-6 text-left transition hover:border-[#d4af37] hover:bg-[#d4af37]/10"
                  >
                    <Sparkles
                      size={24}
                      className="mb-6 text-[#d4af37] transition group-hover:scale-110"
                    />
                    <span className="font-display text-3xl font-bold">
                      {option}
                    </span>
                    <span className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-white/45 group-hover:text-[#d4af37]">
                      Select <ArrowRight size={14} />
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto mt-16 max-w-6xl"
            >
              <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                <div>
                  <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.35em] text-[#d4af37]">
                    Your Matches
                  </p>
                  <h2 className="font-display text-4xl font-bold md:text-6xl">
                    Recommended for you
                  </h2>
                </div>

                <button
                  onClick={restart}
                  className="w-fit border border-white/15 px-6 py-3 text-xs font-bold uppercase tracking-[0.22em] text-white/65 transition hover:text-white"
                >
                  Start Again
                </button>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                {recommendations.map((product, index) => (
                  <motion.a
                    key={product.slug}
                    href={`/product/${product.slug}`}
                    initial={{ opacity: 0, y: 34 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    className="group border border-white/10 bg-[#111] p-5 transition hover:border-[#d4af37]"
                  >
                    <div className="aspect-[3/4] bg-black">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-contain p-7 transition duration-700 group-hover:scale-105"
                        onError={(event) => {
                          event.currentTarget.src = product.fallback;
                        }}
                      />
                    </div>

                    <h3 className="mt-6 font-display text-3xl font-bold">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#d4af37]/75">
                      {product.inspired}
                    </p>
                    <p className="mt-4 text-sm leading-7 text-white/55">
                      {product.quote}
                    </p>

                    <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#d4af37]">
                      View Fragrance <ArrowRight size={14} />
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}