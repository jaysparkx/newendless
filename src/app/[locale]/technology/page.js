import PageMessages from "../../../components/common/PageMessages";

import React from "react";
import Hero from "../../../components/Technology/HeroSection";
import AgencyTech from "../../../components/Technology/AgencyTech.jsx";
import DeepSys from "../../../components/Technology/DeepSys";
import Research from "../../../components/Technology/Research";
import Doc from "../../../components/Technology/TechDoctorin";


export default async function AboutPage({ params }) {
  return (
    <PageMessages params={params} namespaces={["HeroTechnology", "Technology", "Deepsys", "Reasearch", "TechDoctorin"]}>
    <div>
<Hero/>
<AgencyTech/>
<DeepSys/>
<Research/>
<Doc/>
    </div>
    </PageMessages>
  );
}
