import PageMessages from "../../../components/common/PageMessages";

import React from "react";
import Hero from "../../../components/OilPage/Hero";
import OurServices from "../../../components/OilPage/OurServices";
import Us from "../../../components/OilPage/Us";
import WhyUs from "../../../components/OilPage/WhyUs";
import Cta from "../../../components/home/CTASection";


export default async function AboutPage({ params }) {
  return (
    <PageMessages params={params} namespaces={["Herooil", "OilServces", "UsOil", "OilWhyServces", "CTA"]}>
    <div>
<Hero/>
<OurServices/>
<Us/>
<WhyUs/>
<Cta/>
    </div>
    </PageMessages>
  );
}
