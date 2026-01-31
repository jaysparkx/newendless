
import React from "react";
import Hero from "../../../components/DefensePage/HeroSection";
import Defense from "../../../components/DefensePage/Defense";
import DefenseIntilg from "../../../components/DefensePage/DefenseIntilg";
import DefenseCyber from "../../../components/DefensePage/DefenseCyber";
import Dectrorin from "../../../components/DefensePage/Doctrine";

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
<Defense/>
<DefenseIntilg/>
<DefenseCyber/>
<Dectrorin/>
    </div>
  );
}
