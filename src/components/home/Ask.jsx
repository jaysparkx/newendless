"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";

export default function FAQSection() {
  const t = useTranslations("FAQ");
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.2 });
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAnswer = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqItems = t.raw("items");

  // Detect if the current page is Arabic
  const isArabic =
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/ar");

  // ✅ LTR: x:-50  |  RTL: y:-50
  const questionVariant = isArabic
    ? {
        hidden: { opacity: 0, y: -50 },
        visible: (i) => ({
          opacity: 1,
          y: 0,
          transition: { delay: i * 0.2, duration: 0.6 },
        }),
      }
    : {
        hidden: { opacity: 0, x: -50 },
        visible: (i) => ({
          opacity: 1,
          x: 0,
          transition: { delay: i * 0.2, duration: 0.6 },
        }),
      };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="bg-black text-white py-20 px-6 md:px-16"
      dir={isArabic ? "rtl" : "ltr"}
    >
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <p className="text-sm text-main uppercase mb-2">{t("subheading")}</p>
        <h2 className="text-3xl md:text-5xl font-semibold">{t("heading")}</h2>
      </motion.div>

      {/* Questions List */}
      <div className="flex flex-col gap-4 ">
        {faqItems.map((item, index) => (
          <motion.div
            key={index}
            custom={index}
            variants={questionVariant}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="bg-[#1c1a1a] rounded-lg cursor-pointer overflow-hidden rounded-xl"
          >
            {/* Question */}
            <button
              onClick={() => toggleAnswer(index)}
              className={`w-full  flex p-6 text-white focus:outline-none justify-between items-center ${
                isArabic ? "flex-row-reverse" : "flex-row"
              }`}
            >
              <h6 className="text-white text-lg text-start">{item.question}</h6>

              <div
                className={`w-6 h-6 flex items-center justify-center text-main text-xl ${
                  isArabic ? "order-first ml-2" : "order-last mr-2"
                }`}
              >
                {openIndex === index ? "-" : "+"}
              </div>
            </button>

            {/* Answer */}
            <AnimatePresence initial={false}>
              {openIndex === index && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 80,
                    damping: 12,
                    mass: 0.5,
                    delay: index * 0.1,
                  }}
                  className="px-6 pb-6 text-white"
                >
                  <p>{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
