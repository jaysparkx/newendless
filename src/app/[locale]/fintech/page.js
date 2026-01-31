
import React from "react";
import Hero from "../../../components/FintechPage/HeroSection";
import Fintech from "../../../components/FintechPage/Fintech";
import Edith from "../../../components/FintechPage/Edith";
import Banking from "../../../components/FintechPage/Banking";
import Doctrin from "../../../components/FintechPage/DoctrinFintech";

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
<Fintech/>
<Edith/>
<Banking/>
<Doctrin/>
    </div>
  );
}
