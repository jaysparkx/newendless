"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTranslations } from "next-intl";

/* Animated Yellow Word */
const AnimatedYellowWord = ({ text }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "end 30%"],
  });

  const isArabic = /[\u0600-\u06FF]/.test(text);

  if (isArabic) {
    const color = useTransform(
      scrollYProgress,
      [0, 1],
      ["rgba(0,0,0,0.3)", "#e9c369"]
    );
    return (
      <motion.span ref={ref} style={{ color }}>
        {text}
      </motion.span>
    );
  }

  const letters = text.split("");

  return (
    <span ref={ref} className="inline-block">
      {letters.map((letter, i) => {
        const start = i / letters.length;
        const end = (i + 1) / letters.length;

        const color = useTransform(
          scrollYProgress,
          [start, end],
          ["rgba(0,0,0,0.3)", "#e9c369"]
        );

        return (
          <motion.span key={i} style={{ color }}>
            {letter === " " ? "\u00A0" : letter}
          </motion.span>
        );
      })}
    </span>
  );
};

/* right Paragraph */
const SimpleParagraph = ({ text }) => (
  <p className="text-primary mb-4 text-md xl:mt-9 font-semibold leading-tight ">
    {text}
  </p>
);

/* Simple Paragraph */
const SimpleParagraphh = ({ text }) => (
  <p className="text-white mb-4 text-md xl:mt-9  leading-tight ">{text}</p>
);

/* Pillars as 3 Cards Side by Side with staggered animation */
const AnimatedPillars = ({ pillars }) => (
  <motion.div
    className="flex flex-col md:flex-row gap-6 items-stretch"
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.3 }}
    variants={{
      show: {
        transition: {
          staggerChildren: 0.2,
        },
      },
    }}
  >
    {pillars.map((pillar, index) => (
      <motion.div
        key={index}
        className="relative flex-1 rounded-xl overflow-hidden flex flex-col"
        variants={{
          hidden: { opacity: 0, y: 12 },
          show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
        }}
      >
        {/* Background Image */}
        <div className="absolute inset-0 bg-cover bg-center" />

        {/* Overlay */}
        <div className="absolute inset-0 bg-[#1c1a1a]" />

        {/* Content */}
        <div className="relative px-6 py-4 flex flex-col justify-center h-full">
          <h3 className="font-semibold text-main mb-2">{pillar.title}</h3>
          <p className="text-white font-normal leading-snug">{pillar.description}</p>
        </div>
      </motion.div>
    ))}
  </motion.div>
);

/* Sectors List with staggered animation */
const AnimatedSectors = ({ sectors }) => (
  <motion.ul
    className="space-y-4"
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.3 }}
    variants={{
      show: { transition: { staggerChildren: 0.15 } },
    }}
  >
    {sectors.map((sector, i) => (
      <motion.li
        key={i}
        className="flex items-start gap-3"
        variants={{
          hidden: { opacity: 0, y: 12 },
          show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
        }}
      >
        {/* ICON + BG */}
        <span className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>

        {/* TEXT */}
        <p className="text-primary font-normal leading-snug">{sector}</p>
      </motion.li>
    ))}
  </motion.ul>
);

/* MAIN COMPONENT */
export default function GlobalPortfolioSection() {
  const t = useTranslations("globalportfolio");

  const pillars = t.raw("pillars") || [];
  const sectors = t.raw("sectors") || [];

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <motion.section
      className="mx-auto px-4 sm:px-6 lg:px-16 bg-dropdown py-16 md:pt-20"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
    >
      {/* Title SIDE */}
      <motion.div className=" my-16" variants={fadeUp}>
        <span className="text-primary text-base font-poppins flex items-center font-medium gap-2 mb-2 md:mb-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="8"
            height="8"
            viewBox="0 0 8 8"
            fill="none"
          >
            <circle cx="4" cy="4" r="4" fill="#50808c"></circle>
          </svg>
          {t("label")}
        </span>

        <h1 className="title-section mt-4 text-3xl md:text-4xl lg:text-6xl leading-tight">
          <AnimatedYellowWord text={t("heading.part1")} />{" "}
          <span className="text-primary">{t("heading.part2")}</span>
          <br />
          <AnimatedYellowWord text={t("heading.part3")} />{" "}
          <span className="text-primary">{t("heading.part4")}</span>
        </h1>
      </motion.div>

      {/* RIGHT SIDE — SAME WIDTH FOR BOTH CARDS */}
      <div className="flex flex-col xl:flex-row gap-8 omnia">
        {/* CARD 1 */}
        <motion.div
          className="bg-bg rounded-3xl p-6 xl:flex-[2] w-full"
          variants={fadeUp}
        >
          <SimpleParagraphh text={t("paragraph")} />

          <div className="mb-8">
            <h2 className="text-white text-lg font-semibold mb-4">
              {t("subParagrph")}
            </h2>
            <AnimatedPillars pillars={pillars} />
          </div>
        </motion.div>

        {/* CARD 2 */}
        <motion.div
          className="bg-main rounded-3xl p-6 xl:flex-[1] w-full"
          variants={fadeUp}
        >
          <SimpleParagraph text={t("sectorsTitle")} />

          <div className="mb-8">
            <AnimatedSectors sectors={sectors} />
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
