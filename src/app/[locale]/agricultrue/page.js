
import React from "react";
import Hero from "../../../components/Agricultrue/Hero";
import Agriculture from "../../../components/Agricultrue/Agriculture";
import Biological from "../../../components/Agricultrue/Biological";
import Predactive from "../../../components/Agricultrue/Predactive";
import Doctrin from "../../../components/Agricultrue/Doctrin";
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
<Agriculture/>
<Biological/>
<Predactive/>
<Doctrin/>
    </div>
  );
}
