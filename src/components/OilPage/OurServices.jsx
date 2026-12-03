"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

const featuresKeys = ["nitrogen", "pipeline", "water", "chemical"];

// Water and chemical work is covered in the pipeline section.
const SECTION_FOR = { nitrogen: "#nitrogen", pipeline: "#pipeline", water: "#pipeline", chemical: "#pipeline" };

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.25 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const OurServices = () => {
  const t = useTranslations("OilServces");

  return (
    <section
      id="features"
      className="mx-auto px-4 sm:px-6 lg:px-16 bg-dropdown pt-16 md:py-20"
    >
      {/* Heading */}
      <div className="text-center mb-12">
        <p className="text-main text-xl mb-2">{t("ourServicesOil")}</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl text-primary font-bold leading-tight">
          {t("titeleServicesOil")}
        </h2>
      </div>

      {/* Features Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {featuresKeys.map((key, idx) => {
          const item = t.raw(`features.${key}`);
          return (
            <motion.a
              key={idx}
              href={SECTION_FOR[key]}
              className="group bg-white/70 rounded-[16px] flex flex-col gap-6 justify-start p-8 h-[346px] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary"
              variants={cardVariants}
            >
              {/* Image */}
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg overflow-hidden mx-auto">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-10 h-10 object-contain"
                />
              </div>

              {/* Title */}
              <h6 className="text-secondary font-semibold text-lg text-center">
                {item.title}
              </h6>

              {/* Description */}
              <p className="text-primary font-semibold text-sm text-center">
                {item.supdescription}
              </p>

              <span className="mt-auto flex items-center justify-center gap-1 text-sm font-medium text-secondary">
                <span aria-hidden="true" className="transition-transform group-hover:translate-y-0.5">↓</span>
              </span>
            </motion.a>
          );
        })}
      </motion.div>
    </section>
  );
};

export default OurServices;
