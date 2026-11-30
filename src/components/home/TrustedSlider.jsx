"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";

export default function TrustedSlider() {
  const t = useTranslations("Trusted");

  const companyLogos = [
    "/images/ccsalogo.svg",
    "/images/kjologo.webp",
    "/images/binlogo.webp",
    "/images/alfanarlogo.webp",
    "/images/siscologo.webp",
    "/images/kentlogo.webp",
    "/images/cnsalogo.svg",
    "/images/sinologo.webp",
    "/images/nesmalogo.webp",
    "/images/schem.webp",
    "/images/techlogo.webp",
    "/images/drnyslogo.webp",
    "/images/catlogo.webp",
    "/images/arlogo.webp",
    "/images/lashenlogo.svg",
    "/images/seplogo.webp",
    "/images/rosenlogo.svg",
    "/images/zomcologo.webp",
    "/images/cpsalogo.svg",
    "/images/cwsalogo.svg",
    "/images/nshlogo.webp",
    "/images/reyztlogo.svg",
    "/images/aramcologo.webp",
    "/images/zamillogo.webp",
  ];

  const [scrollWidth, setScrollWidth] = useState(0);
  const sliderRef = useRef(null);

  useEffect(() => {
    if (sliderRef.current) {
      setScrollWidth(sliderRef.current.scrollWidth / 2); // duplicate array
    }
  }, []);

  const isArabic = useLocale() === "ar";

  return (
    <section
      className={`py-8 md:py-12 lg:py-[5rem] xl:py-32 bg-dropdown overflow-hidden ${
        isArabic ? "text-right" : "text-center"
      }`}
      dir={isArabic ? "rtl" : "ltr"}
    >
      {/* Section Title */}
      <div className="container mx-auto px-4 mb-16 text-center">
        <h3
          className={`mb-16 text-lg lg:text-[2rem] xl:text-h3 font-medium ${
            isArabic ? "font-[Cairo]" : "font-poppins"
          }`}
        >
          {t("title")} <span className="text-main">{t("highlight")}</span>{" "}
          {t("subtitle")}
        </h3>
      </div>

      {/* Scrolling Logos */}
      <div className="relative w-full overflow-hidden" dir="ltr">
        <motion.div
          ref={sliderRef}
          className="flex"
          animate={{ x: [0, -scrollWidth] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 80 }}
        >
          {[...companyLogos, ...companyLogos].map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[120px] md:w-[150px] lg:w-[170px] mx-3 flex items-center justify-center"
            >
              <div className="relative h-[40px] md:h-[60px] lg:h-[72px] w-[100px] md:w-[130px] lg:w-[160px]">
                <img
                  src={logo}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-[40px] md:h-[60px] lg:h-[72px] w-[80px] md:w-[100px] lg:w-[120px] object-contain hover:grayscale transition-all duration-800"
                />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
