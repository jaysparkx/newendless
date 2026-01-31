
import React from "react";
import Hero from "../../../components/Industry/HeroSection";
import Industry from "../../../components/Industry/Industry";
import AutoIndustry from "../../../components/Industry/AutoIndustry";
import SubchIndustry from "../../../components/Industry/SubchIndustry";
import Doctrin from "../../../components/Industry/Doctrin";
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
<Industry/>
<AutoIndustry/>
<SubchIndustry/>
<Doctrin/>
    </div>
  );
}
