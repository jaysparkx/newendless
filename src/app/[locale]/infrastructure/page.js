
import React from "react";
import Hero from "../../../components/Infrastructure/HeroSection";
import Infra from "../../../components/Infrastructure/Infrastrcutrue";
import Telecom from "../../../components/Infrastructure/Telecom";
import Utilities from "../../../components/Infrastructure/InfroUtilitis";
import InfraDoctorin from "../../../components/Infrastructure/InfraDoctorin";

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
<Infra/>
<Telecom/>
<Utilities/>
<InfraDoctorin/>
    </div>
  );
}
