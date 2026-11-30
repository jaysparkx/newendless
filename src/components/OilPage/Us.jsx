"use client";

import React from "react";
import { useTranslations } from "next-intl";
import LearnMoreButton from "../common/letsTalkBtn";
import { useLocale } from "next-intl";
import Link from "next/link";

const FixedBackgroundHero = () => {
  const t = useTranslations("UsOil");
  const locale = useLocale(); 

  return (
    <section className="relative w-full h-[60vh] md:h-[70vh] lg:h-[80vh] overflow-hidden">
      {/* Background Image */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://res.cloudinary.com/dupanjslv/image/upload/f_auto,q_auto,c_limit,w_1920/v1765692222/aboutusoil_bn5wng.jpg')] bg-cover bg-center bg-fixed z-0"></div>

      {/* Overlay (optional for better text contrast) */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/30 z-0"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center items-start h-full px-6 md:px-16 lg:px-28 text-start">
        <p className="text-tertiary text-base md:text-lg font-semibold mb-4">
          {t("heading")}
        </p>

        <h1 className="text-white text-2xl md:text-3xl lg:text-4xl font-bold leading-tight">
          {t("paragraph")}
          <br />
          {t("paragraphh")}
        </h1>

        <Link href={`/${locale}/contact`} className="mt-6">
          <LearnMoreButton  />
        </Link>
      </div>
    </section>
  );
};

export default FixedBackgroundHero;
