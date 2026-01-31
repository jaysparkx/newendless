"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

const featuresKeys = ["nitrogen", "pipeline", "water"];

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

const InfrastructureUtilities = () => {
  const t = useTranslations("InfroUtilitis");

  return (
    <section
      id="features"
      className="mx-auto px-4 sm:px-6 lg:px-16 bg-dropdown pt-16 md:py-20"
    >
      {/* Heading */}
      <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-primary font-bold leading-tight mb-2">
          {t("ourServicesOil")}
        </h2>
        <p className="text-secondary text-xl ">{t("titeleServicesOil")}</p>
      
      </div>

      {/* Features Grid */}
        <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
        >
            {featuresKeys.slice(0, 3).map((key, idx) => {
            const item = t.raw(`features.${key}`);
            return (
                <motion.div
                key={idx}
                className="bg-white/70 rounded-[16px] flex flex-col gap-6 justify-start p-8"
                variants={cardVariants}
                >
        

                {/* Title */}
                <div className="flex items-center gap-4">
            <div className="w-1 h-8 bg-secondary rounded-full"></div>
            <h6 className="text-gray-900 font-extrabold text-xl">{item.title}</h6>
            </div>

                {/* Description */}
                <p className="text-gray-700 font-medium text-base">{item.supdescription}</p>
    {item.items && (
    <ul className="flex flex-col gap-2 mt-2">
        {item.items.map((liText, liIdx) => (
        <li key={liIdx} className="flex items-center gap-2 text-primary font-light text-[17px]">
            {/* Dot */}
            <span className="w-2 h-2 bg-secondary rounded-full inline-block"></span>
            {/* Text */}
            {liText}
        </li>
        ))}
    </ul>
    )}

            <p className="text-gray-700 font-semibold text-sm text-start">
                    {item.lastOne} <br/>   {item.lastTwo}
                </p>
                
                </motion.div>
            );
            })}
        </motion.div>
    </section>
  );
};

export default InfrastructureUtilities;
