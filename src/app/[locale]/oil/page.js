
import React from "react";
import Hero from "../../../components/OilPage/Hero";
import OurServices from "../../../components/OilPage/OurServices";
import Us from "../../../components/OilPage/Us";
import WhyUs from "../../../components/OilPage/WhyUs";
import Cta from "../../../components/home/CTASection";


export const generateStaticParams = async () => {
  return [
    { locale: "en" },
    { locale: "ar" },
 
  ];
};

export default function AboutPage() {
  return (
    <div>
<Hero/>
<OurServices/>
<Us/>
<WhyUs/>
<Cta/>
    </div>
  );
}
