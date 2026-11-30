import PageMessages from "../../../components/common/PageMessages";

import React from "react";
import Hero from "../../../components/AboutUs/HeroSection";
import Trusted from "../../../components/home/TrustedSlider.jsx";
import WhoUS from '../../../components/AboutUs/AboutUs';
import InfoUs from '../../../components/AboutUs/InfoUs';
import Vison from "../../../components/AboutUs/vison";
import Team from "../../../components/AboutUs/Team";
import CTASection from "../../../components/home/CTASection";



export default async function AboutPage({ params }) {
  return (
    <PageMessages params={params} namespaces={["Aboutushero", "Trusted", "VisionSection", "aboutinfo", "vision", "TestimonialsSection", "CTA"]}>
    <div>
      <Hero />
     
      <WhoUS/>
     <Vison/>
      <InfoUs/>
        
      <Team/>
        <Trusted/>
    

         <CTASection />

    </div>
    </PageMessages>
  );
}
