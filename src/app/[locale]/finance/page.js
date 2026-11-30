import PageMessages from "../../../components/common/PageMessages";

import React from "react";
import Hero from "../../../components/FinancePage/HeroSection";
import Finance from "../../../components/FinancePage/Finance";
import Quantaum from "../../../components/FinancePage/Quantum";
import Markest from "../../../components/FinancePage/Markets";
import Doctrin from "../../../components/FinancePage/Doctrin";



export default async function AboutPage({ params }) {
  return (
    <PageMessages params={params} namespaces={["Herofinance", "Finance", "Quantam", "Markets", "Doctorin"]}>
    <div>
<Hero/>
<Finance/>
<Quantaum/>
<Markest/>
<Doctrin/>

    </div>
    </PageMessages>
  );
}
