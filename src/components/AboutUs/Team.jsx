"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaLinkedinIn } from "react-icons/fa";
import { useTranslations } from "next-intl";

/* Animated Yellow Word */
const AnimatedYellowWord = ({ text }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "end 30%"] });
  const isArabic = /[\u0600-\u06FF]/.test(text);

  if (isArabic) {
    const color = useTransform(scrollYProgress, [0, 1], ["rgba(255,255,255,0.2)", "#e9c369"]);
    return (
      <motion.span ref={ref} style={{ color }} className="inline-block transition-colors duration-300">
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
        const color = useTransform(scrollYProgress, [start, end], ["rgba(255,255,255,0.2)", "#e9c369"]);
        return (
          <motion.span key={i} style={{ color }} className="inline-block transition-colors duration-300">
            {letter === " " ? "\u00A0" : letter}
          </motion.span>
        );
      })}
    </span>
  );
};

/* Leadership Team */
const LeadershipTeam = () => {
  const t = useTranslations("leadership");

  const teamMembers = [
    { name: t("member1_name"), title: t("member1_title"), image: t("member1_image"), linkedin: t("member1_linkedin") },
    { name: t("member2_name"), title: t("member2_title"), image: t("member2_image"), linkedin: t("member2_linkedin") },
    { name: t("member3_name"), title: t("member3_title"), image: t("member3_image"), linkedin: t("member3_linkedin") },
    { name: t("member4_name"), title: t("member4_title"), image: t("member4_image"), linkedin: t("member4_linkedin") },
    { name: t("member5_name"), title: t("member5_title"), image: t("member5_image"), linkedin: t("member5_linkedin") },
  ];

  return (
    <section className="block_outer u-container u-container--2 py-[clamp(70px,calc(52.5px+4.16667cqw),120px)] mx-auto px-4 sm:px-6 lg:px-16 bg-black pt-16 md:pt-20">
      <div className="block_inner u-container u-container--1 u-container--pad flex flex-col gap-12">

        {/* Heading */}
        <div className="lg:w-2/3 text-start">
          <span className="text-white font-poppins flex items-center font-medium gap-2 mb-2 md:mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
              <circle cx="4" cy="4" r="4" fill="#50808c" />
            </svg>
            {t("atCompany")}
          </span>

          <h1 className="title-section mt-4 text-3xl md:text-4xl lg:text-5xl leading-tight">
            <AnimatedYellowWord text={t("meet")} />{" "}
            <span className="text-white">{t("our")}</span>
            <br />
            <span className="text-white">{t("leadershipTeam")}</span>
          </h1>
        </div>

        {/* Team Members */}
        <div className="grid grid-cols-2 gap-6 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10 mt-4">
          {teamMembers.map((member, idx) => (
            <motion.div
              key={idx}
              className="member"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
            >
              {/* Image with motion */}
              <motion.div
                className="relative w-full aspect-square rounded-xl overflow-hidden bg-[#545466]"
                initial={{ scale: 0.95 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
              >
                <Image src={member.image} alt={member.name} fill className="object-cover" />
              </motion.div>

              {/* Meta */}
              <div className="member_meta mt-4">
                <div className="flex justify-between items-start w-full">

                  {/* LEFT SIDE: Name + Title */}
                  <div className="text-start">
                    <div className="meta_name text-white text-sm sm:text-md md:text-lg font-semibold">
                      {member.name}
                    </div>
                    <div className="meta_title text-white text-primary text-sm">
                      {member.title}
                    </div>
                  </div>

                  {/* RIGHT SIDE: Social Icons */}
                  <div className="flex items-center gap-2 mt-1">
                    {member.linkedin && (
                      <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                        <FaLinkedinIn className="text-secondary w-5 h-5" />
                      </a>
                    )}
                  </div>

                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LeadershipTeam;
