import React from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Hero from "../../../components/Partners/HeroSection";
import Models from "../../../components/Partners/Models";
import PartnerLogos from "../../../components/Partners/PartnerLogos";
import Sectors from "../../../components/Partners/Sectors";
import Process from "../../../components/Partners/Process";
import CTASection from "../../../components/home/CTASection";

export const generateStaticParams = async () => {
  return [{ locale: "en" }, { locale: "ar" }];
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Partners.meta" });
  const title = t("title");
  const description = t("description");

  return {
    title,
    description,
    openGraph: { title, description, siteName: "Endless Building", type: "website" },
  };
}

export default async function PartnersPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div>
      <Hero />
      <Models />
      <PartnerLogos />
      <Sectors />
      <Process />
      <CTASection />
    </div>
  );
}
