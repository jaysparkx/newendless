import PageMessages from "../../../components/common/PageMessages";

import React from "react";
import Hero from "../../../components/FintechPage/HeroSection";
import Fintech from "../../../components/FintechPage/Fintech";
import Edith from "../../../components/FintechPage/Edith";
import Banking from "../../../components/FintechPage/Banking";
import Doctrin from "../../../components/FintechPage/DoctrinFintech";

export default async function AboutPage({ params }) {
  return (
    <PageMessages params={params} namespaces={["HeroFintech", "Fintech", "Edith", "Banking", "FintechDoctorin"]}>
    <div>
<Hero/>
<Fintech/>
<Edith/>
<Banking/>
<Doctrin/>
    </div>
    </PageMessages>
  );
}
