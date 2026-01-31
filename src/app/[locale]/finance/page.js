
import React from "react";
import Hero from "../../../components/FinancePage/HeroSection";
import Finance from "../../../components/FinancePage/Finance";
import Quantaum from "../../../components/FinancePage/Quantum";
import Markest from "../../../components/FinancePage/Markets";
import Doctrin from "../../../components/FinancePage/Doctrin";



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
<Finance/>
<Quantaum/>
<Markest/>
<Doctrin/>

    </div>
  );
}
