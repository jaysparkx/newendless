
import React from "react";
import Hero from "../../../components/EnergyPage/HeroSection";
import Energy from "../../../components/EnergyPage/Energy";
import Digital from "../../../components/EnergyPage/Digital";
import Infra from "../../../components/EnergyPage/Infra";
import Graph from "../../../components/EnergyPage/Graph";
import EnergyDoctin from "../../../components/EnergyPage/EnergyDoctin";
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
<Energy/>
<Digital/>
<Infra/>
<Graph/>
<EnergyDoctin/>
    </div>
  );
}
