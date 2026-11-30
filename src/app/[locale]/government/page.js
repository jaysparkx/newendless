import PageMessages from "../../../components/common/PageMessages";

import React from "react";
import Hero from "../../../components/Government/HeroSection";
import Gover from "../../../components/Government/Government";
import SectorGover from "../../../components/Government/SectorGover";
import GoverSecury from "../../../components/Government/GoverSecury";
import GoverDoctrin from "../../../components/Government/GoverDoctrin";
export default async function AboutPage({ params }) {
  return (
    <PageMessages params={params} namespaces={["HeroGover", "Gover", "GovSector", "Secure", "GoverDoctorin"]}>
    <div>
<Hero/>
<Gover/>
<SectorGover/>
<GoverSecury/>
<GoverDoctrin/>
    </div>
    </PageMessages>
  );
}
