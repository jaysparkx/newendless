"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useTranslations } from "next-intl";

// ================================
// 🔸 AnimatedYellowWord Component
// ================================
const AnimatedYellowWord = ({ text }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "end 20%"],
  });

  // 🟡 Detect Arabic text
  const isArabic = /[\u0600-\u06FF]/.test(text);

  // ✅ Safety check in case text is undefined
  if (!text || typeof text !== "string") return null;

  if (isArabic) {
    // Arabic → color the whole word smoothly at once
    const color = useTransform(
      scrollYProgress,
      [0, 1],
      ["rgba(209,213,219,0.3)", "#e9c369"]
    );

    return (
      <motion.span
        ref={ref}
        style={{ color }}
        dir="rtl"
        className="inline-block transition-colors duration-300"
      >
        {text}
      </motion.span>
    );
  } else {
    // English → animate each letter individually
    const letters = text.split("");
    return (
      <span ref={ref} className="inline-block">
        {letters.map((letter, i) => {
          const start = i / letters.length;
          const end = (i + 1) / letters.length;
          const color = useTransform(
            scrollYProgress,
            [start, end],
            ["rgba(209,213,219,0.3)", "#e9c369"]
          );

          return (
            <motion.span
              key={i}
              style={{ color }}
              className="inline-block transition-colors duration-300"
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          );
        })}
      </span>
    );
  }
};

// ================================
// 🔸 EmpowerSection Component
// ================================
export default function EmpowerSection() {
  const t = useTranslations("Empower");
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.2 });
  const cards = t.raw("cards");

  const cardVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.3, duration: 0.8 },
    }),
  };

  return (
    <section
      ref={sectionRef}
      className="bg-black text-white py-[5rem] px-6 md:px-16 relative overflow-hidden "
    >
      {/* ====== TITLE ====== */}
      <motion.h2
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-semibold mb-12 text-center"
      >
        <AnimatedYellowWord text={t("title.highlight")} />{" "}
        <span className="text-white">{t("title.main")}</span>
      </motion.h2>

      {/* ====== CARDS ====== */}
      <div className="flex flex-col md:flex-col  lg:flex-row gap-6 md:gap-8 items-stretch">
        <div className="flex flex-col gap-6 flex-[0.6]">
          {cards.slice(0, 2).map((card, index) => (
            <motion.div
              key={card.title}
              custom={index}
              variants={cardVariant}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="bg-[#1c1a1a] rounded-xl p-[48px] flex flex-col gap-6"
            >
              <h3 className="text-2xl font-semibold mb-2">{card.title}</h3>
              <p className="text-white">{card.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          custom={2}
          variants={cardVariant}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="bg-[#1c1a1a] rounded-xl p-[48px] flex flex-col justify-start gap-6 flex-[0.4]"
        >
          <h3 className="text-2xl font-semibold mb-2">
            {cards[2].title}
          </h3>
          <p className="text-white">{cards[2].description}</p>
          <p className="text-white">{cards[2].descriptionBR}</p>
        </motion.div>
      </div>
    </section>
  );
}
