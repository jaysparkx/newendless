
import React from "react";
import Hero from "../../../components/MedicalPage/HeroSection";
import Medical from "../../../components/MedicalPage/Medical";
import Clinic from "../../../components/MedicalPage/Clinic";
import BioTech from "../../../components/MedicalPage/BioTech";
import Doctrin from "../../../components/MedicalPage/Doctrin";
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
<Medical/>
<Clinic/>
<BioTech/>
<Doctrin/>
    </div>
  );
}
