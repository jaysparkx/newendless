import PageMessages from "../../../components/common/PageMessages";
import React from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Hero from "../../../components/Partners/HeroSection";
import Models from "../../../components/Partners/Models";
import Companies from "../../../components/Partners/Companies";
import PartnerLogos from "../../../components/Partners/PartnerLogos";
import Sectors from "../../../components/Partners/Sectors";
import Process from "../../../components/Partners/Process";
import CTASection from "../../../components/home/CTASection";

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
    <PageMessages params={params} namespaces={["CTA"]}>
    <div>
      <Hero />
      <Models />
      <Companies />
      <PartnerLogos />
      <Sectors />
      <Process />
      <CTASection />
    </div>
    </PageMessages>
  );
}
