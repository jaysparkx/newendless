
import React from "react";
import Hero from "../../../components/AboutUs/HeroSection";
import Trusted from "../../../components/home/TrustedSlider.jsx";
import WhoUS from '../../../components/AboutUs/AboutUs';
import InfoUs from '../../../components/AboutUs/InfoUs';
import Vison from "../../../components/AboutUs/vison";
import Team from "../../../components/AboutUs/Team";
import CTASection from "../../../components/home/CTASection";



export const generateStaticParams = async () => {
  return [
    { locale: "en" },
    { locale: "ar" },
 
  ];
};

export default function AboutPage() {
  return (
    <div>
      <Hero />
     
      <WhoUS/>
   
      <InfoUs/>
        
      <Team/>
        <Trusted/>
      <Vison/>

         <CTASection />

    </div>
  );
}
