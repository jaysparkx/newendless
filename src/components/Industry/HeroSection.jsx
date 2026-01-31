"use client";

import React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import HeroLayout from "../common/HeroLayout";
import LearnMoreButton from "../common/letsTalkBtn";
import { motion } from "framer-motion";
import { useLocale } from "next-intl";

const HeroSection = () => {
  const t = useTranslations("HeroIndustry");
  const locale = useLocale(); 

  // Animation variants for text elements
  const fadeDown = {
    hidden: { opacity: 0, y: -30 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.25 * i, duration: 0.8, ease: "easeOut" },
    }),
  };

  return (
    <main className="transition-spacing duration-300 relative">
      <HeroLayout videoSrc="https://res.cloudinary.com/dupanjslv/video/upload/v1765776276/industry_w3ckwx.mp4" poster="https://res.cloudinary.com/dupanjslv/image/upload/v1765776293/agricultural-silos-building-exterior_trtzga.jpg">
        
        {/* Dark overlay layer */}
        <div className="absolute inset-0 bg-black/20 z-10 pointer-events-none"></div>

        {/* Subheading */}
        <motion.div
          className="col-span-12 relative z-20"
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeDown}
        >
          <h4 className="text-white font-light text-sm lg:text-base mb-0">
            {t("subheading")}
          </h4>
        </motion.div>

        {/* Main Heading */}
        <motion.div
          className="col-span-12 md:col-span-5 lg:col-span-10 2xl:col-span-7 relative z-20"
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeDown}
        >
          <h1 className="text-white text-4xl sm:text-5xl lg:text-7xl font-medium leading-tight">
            {t("heading")}
          </h1>
        </motion.div>

        {/* Paragraph + Button */}
        <motion.div
          className="col-span-12 lg:col-span-10 2xl:col-start-8 2xl:col-span-5 flex flex-col justify-evenly space-y-4 2xl:space-y-6 relative z-20"
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeDown}
        >
          <p className="text-white text-base font-normal">
            {t("paragraph")}
          </p>

          <div className="flex flex-row gap-3">
            <Link href={`/${locale}/contact`} aria-label={t("button")}>
              <LearnMoreButton text={t("button")} />
            </Link>
          </div>
        </motion.div>
      </HeroLayout>
    </main>
  );
};

export default HeroSection;
