"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaLock, FaSyncAlt, FaBrain } from "react-icons/fa";
import { useTranslations } from "next-intl";

const features = [
  { key: "vision", icon: FaLock },
  { key: "mission", icon: FaSyncAlt },
  { key: "values", icon: FaBrain }
];

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.25 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const WhyChooseUs = () => {
  const t = useTranslations("vision");

  return (
    <section id="features" className="mx-auto px-4 sm:px-6 lg:px-16 bg-black pt-16 md:py-20">
      <div className="text-center mb-12">
        <p className="text-main text-base mb-2">
          {t("why_choose_us")}
        </p>

        <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-bold leading-tight">
          {t("best_services_title")} <br />
          {t("best_services_subtitle")}
        </h2>
      </div>

      <motion.div
        className="flex flex-row flex-wrap gap-5 justify-start items-start "
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {features.map(({ key, icon: Icon }, idx) => {
          const item = t.raw(`features.${key}`); // 👈 دي الصح

          return (
            <motion.div
              key={idx}
              className="bg-[#1c1a1a] rounded-[16px] flex flex-col gap-6 justify-start p-[32px_32px_40px] h-[346px] flex-1 min-w-[280px] mb-6"
              variants={cardVariants}
            >
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                <Icon size={24} className="text-main" />
              </div>

              <h6 className="text-white font-semibold text-lg">{item.title}</h6>
              <p className="text-white font-semibold text-sm">{item.supdescription}</p>
              <p className="text-gray-300 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default WhyChooseUs;
