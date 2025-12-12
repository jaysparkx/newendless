"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

const AboutAtlantiser = () => {
  const t = useTranslations("AboutAtlantiser"); 
  const ref = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const paragraphText = t("paragraph"); 
  const paragraph = paragraphText
    .split(" ")
    .map((word) => word + "\u00A0"); 

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      const sectionTop = ref.current.offsetTop;
      const sectionHeight = ref.current.offsetHeight;
      const scrollY = window.scrollY + window.innerHeight / 2;

      let progress = (scrollY - sectionTop) / (sectionHeight - window.innerHeight);
      progress = Math.min(Math.max(progress, 0), 1);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getWordColor = (idx, total) => {
    const wordProgress = scrollProgress * total - idx;
    const opacity = Math.min(Math.max(wordProgress, 0), 1);
    return `rgba(255, 255, 255, ${0.2 + 0.8 * opacity})`;
  };

  return (
    <section
      ref={ref}
      className="about_atlantiser section-py-lg bg-primary relative flex flex-col items-start"
      style={{ minHeight: "505vh" }}
    >
      {/* الخلفية */}
      <div
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center bg-fixed z-0"
        style={{ backgroundImage: "url('/your-bg.jpg')" }}
      />

      {/* الحاوية الرئيسية */}
      <div className="container-rg h-screen sticky top-0 flex flex-col items-center justify-center z-10 px-6 sm:px-8 md:px-12 mx-auto">
        <h2 className="text-lg sm:text-xl md:text-2xl flex justify-center mb-16 text-white/50">
          {t("title")}
        </h2>

        <div className="flex flex-col items-center gap-12 sm:gap-16 max-w-[55rem]">
          <p className="text-center text-3xl sm:text-4xl md:text-4xl lg:text-5xl leading-none whitespace-normal break-words">
            {paragraph.map((word, idx) => (
              <span
                key={idx}
                style={{ color: getWordColor(idx, paragraph.length) }}
                className="inline-block whitespace-nowrap"
              >
                {word}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutAtlantiser;
