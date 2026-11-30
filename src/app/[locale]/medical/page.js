import PageMessages from "../../../components/common/PageMessages";

import React from "react";
import Hero from "../../../components/MedicalPage/HeroSection";
import Medical from "../../../components/MedicalPage/Medical";
import Clinic from "../../../components/MedicalPage/Clinic";
import BioTech from "../../../components/MedicalPage/BioTech";
import Doctrin from "../../../components/MedicalPage/Doctrin";
export default async function AboutPage({ params }) {
  return (
    <PageMessages params={params} namespaces={["HeroMedicl", "Medical", "Clinic", "Biotech", "MedicalDoctorin"]}>
    <div>
<Hero/>
<Medical/>
<Clinic/>
<BioTech/>
<Doctrin/>
    </div>
    </PageMessages>
  );
}
