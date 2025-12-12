"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

const featuresKeys = ["capacity", "rapied", "technology", "quality", "global", "icv"];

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
  const t = useTranslations("OilWhyServces");

  return (
    <section
      id="features"
      className="mx-auto px-4 sm:px-6 lg:px-16 bg-primary pt-16 md:py-20"
    >
      {/* Heading */}
      <div className="text-center mb-12">
        <p className="text-main text-xl mb-2">{t("ourServicesOil")}</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-bold leading-tight">
          {t("titeleServicesOil")}
        </h2>
      </div>

      {/* Features Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {featuresKeys.map((key, idx) => {
          const item = t.raw(`features.${key}`);
          return (
            <motion.div
              key={idx}
              className="bg-[#1c1a1a] rounded-[16px] flex flex-col gap-6 justify-start p-8 h-[346px]"
              variants={cardVariants}
            >
              {/* Image */}
              <div className="w-30 h-30 bg-white rounded-full flex items-center justify-center shadow-lg overflow-hidden mx-auto">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 object-contain"
                />
              </div>

              {/* Title */}
              <h6 className="text-secondary font-semibold text-lg text-center">
                {item.title}
              </h6>

              {/* Description */}
              <p className="text-white font-semibold text-md md:text-lg text-center">
                {item.supdescription}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default OurServices;
