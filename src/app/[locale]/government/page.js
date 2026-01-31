
import React from "react";
import Hero from "../../../components/Government/HeroSection";
import Gover from "../../../components/Government/Government";
import SectorGover from "../../../components/Government/SectorGover";
import GoverSecury from "../../../components/Government/GoverSecury";
import GoverDoctrin from "../../../components/Government/GoverDoctrin";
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
<Gover/>
<SectorGover/>
<GoverSecury/>
<GoverDoctrin/>
    </div>
  );
}
