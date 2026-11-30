import PageMessages from "../../../components/common/PageMessages";

import React from "react";
import Hero from "../../../components/EnergyPage/HeroSection";
import Energy from "../../../components/EnergyPage/Energy";
import Digital from "../../../components/EnergyPage/Digital";
import Infra from "../../../components/EnergyPage/Infra";
import Graph from "../../../components/EnergyPage/Graph";
import EnergyDoctin from "../../../components/EnergyPage/EnergyDoctin";
export default async function AboutPage({ params }) {
  return (
    <PageMessages params={params} namespaces={["HeroEnergy", "Energy", "DgitalOil", "Infra", "Graph", "EnergyDoctorin"]}>
    <div>
<Hero/>
<Energy/>
<Digital/>
<Infra/>
<Graph/>
<EnergyDoctin/>
    </div>
    </PageMessages>
  );
}
