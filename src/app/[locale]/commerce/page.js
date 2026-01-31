
import React from "react";
import Hero from "../../../components/Commerce/Hero";
import Commerce from "../../../components/Commerce/Commerce";
import RetailComm from "../../../components/Commerce/RetailComm";
import LogisticsComm from "../../../components/Commerce/LogisticsComm";
import Dortin from "../../../components/Commerce/Dortin";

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
<Commerce/>
<RetailComm/>
<LogisticsComm/>
<Dortin/>
    </div>
  );
}
