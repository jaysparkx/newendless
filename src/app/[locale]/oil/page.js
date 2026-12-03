import { setRequestLocale } from "next-intl/server";
import PageMessages from "../../../components/common/PageMessages";

import React from "react";
import Hero from "../../../components/OilPage/Hero";
import OurServices from "../../../components/OilPage/OurServices";
import Us from "../../../components/OilPage/Us";
import WhyUs from "../../../components/OilPage/WhyUs";
import NitrogenServices from "../../../components/OilPage/NitrogenServices";
import PipelineServices from "../../../components/OilPage/PipelineServices";
import Cta from "../../../components/home/CTASection";


export default async function OilPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <PageMessages params={params} namespaces={["Herooil", "OilServces", "UsOil", "OilWhyServces", "CTA"]}>
    <div>
<Hero/>
<OurServices/>
<NitrogenServices />
<PipelineServices />
<Us/>
<WhyUs/>
<Cta/>
    </div>
    </PageMessages>
  );
}
