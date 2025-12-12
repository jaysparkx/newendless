"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

export default function TrustedSlider() {
  const t = useTranslations("Trusted");

  const companyLogos = [
    "/images/ccsalogo.svg",
    "/images/kjologo.png",
    "/images/binlogo.png",
    "/images/alfanarlogo.png",
    "/images/siscologo.png",
    "/images/kentlogo.png",
    "/images/cnsalogo.svg",
    "/images/sinologo.png",
    "/images/nesmalogo.png",
    "/images/schem.png",
    "/images/techlogo.svg",
    "/images/drnyslogo.png",
    "/images/catlogo.webp",
    "/images/arlogo.png",
    "/images/lashenlogo.svg",
    "/images/seplogo.png",
    "/images/rosenlogo.svg",
    "/images/zomcologo.png",
    "/images/cpsalogo.svg",
    "/images/cwsalogo.svg",
    "/images/nshlogo.png",
    "/images/reyztlogo.svg",
    "/images/aramcologo.png",
    "/images/zamillogo.png",
  ];

  const [scrollWidth, setScrollWidth] = useState(0);
  const sliderRef = useRef(null);

  useEffect(() => {
    if (sliderRef.current) {
      setScrollWidth(sliderRef.current.scrollWidth / 2); // duplicate array
    }
  }, []);

  const locale =
    typeof window !== "undefined" && window.location.pathname.startsWith("/ar")
      ? "ar"
      : "en";
  const isArabic = locale === "ar";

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
      <div className="relative w-full overflow-hidden">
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
                  alt={`Company ${index + 1}`}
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
