
import React from "react";
import Hero from "../../../components/Technology/HeroSection";
import AgencyTech from "../../../components/Technology/AgencyTech.jsx";
import DeepSys from "../../../components/Technology/DeepSys";
import Research from "../../../components/Technology/Research";
import Doc from "../../../components/Technology/TechDoctorin";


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
<AgencyTech/>
<DeepSys/>
<Research/>
<Doc/>
    </div>
  );
}
