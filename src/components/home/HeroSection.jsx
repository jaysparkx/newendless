"use client";

import React from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import HeroLayout from "../common/HeroLayout";
import LearnMoreButton from "../common/LearnMoreButton";
import { motion } from "framer-motion";

// Keep variants outside the component to avoid re-creating objects on each render
const fadeDown = {
  hidden: { opacity: 0, y: -50 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.3 + 0.2, duration: 1, ease: "easeOut" },
  }),
};

const HeroSection = () => {
  const t = useTranslations("Hero");
  const locale = useLocale();

  return (
    <main className="transition-spacing duration-300 ">
      <HeroLayout
        videoSrc="https://res.cloudinary.com/dupanjslv/video/upload/v1769036214/abouthero_1_1_alydlf.mp4"
        // Optimize poster delivery (format + quality + width) without changing visuals
        poster="https://res.cloudinary.com/dupanjslv/image/upload/f_auto,q_auto,w_1600/v1769037184/Screenshot_2026-01-13_035010_d2bdhw_1_paccrt.png"
      >
        {/* Subheading */}
        <motion.div
          className="col-span-12"
          custom={0}
          initial="hidden"
          whileInView="visible" // Defer animation work until the element is in view
          viewport={{ once: true, amount: 0.6 }} // Run once to reduce repeated work
          variants={fadeDown}
        >
          <h4 className="text-white font-normal text-base lg:text-base mb-0">
            {t("subheading")}
          </h4>
        </motion.div>

        {/* Main Heading (UNCHANGED) */}
        <motion.div
          className="col-span-12 md:col-span-5 lg:col-span-10 2xl:col-span-7"
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeDown}
        >
          <p className="text-white text-5xl sm:text-5xl leading-[4rem] lg:text-7xl font-medium lg:leading-[5rem]">
            {t("heading")} <br/>
             {t("headingg")}
            
          </p>
        </motion.div>

        {/* Paragraph + Button */}
        <motion.div
          className="col-span-12 lg:col-span-10 2xl:col-start-8 2xl:col-span-5 flex flex-col justify-evenly space-y-4 2xl:space-y-6"
          custom={2}
          initial="hidden"
          whileInView="visible" // Defer animation work until the element is in view
          viewport={{ once: true, amount: 0.4 }} // Run once to reduce repeated work
          variants={fadeDown}
        >
          <p className="text-white text-base lg:text-xl  font-normal">{t("paragraph")}</p>

          <div className="flex flex-row gap-3">
            <Link href={`/${locale}/about`} aria-label={t("button")}>
              <LearnMoreButton text={t("button")} />
            </Link>
          </div>
        </motion.div>
      </HeroLayout>
    </main>
  );
};

export default HeroSection;
