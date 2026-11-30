import PageMessages from "../../../components/common/PageMessages";

import React from "react";
import Hero from "../../../components/Infrastructure/HeroSection";
import Infra from "../../../components/Infrastructure/Infrastrcutrue";
import Telecom from "../../../components/Infrastructure/Telecom";
import Utilities from "../../../components/Infrastructure/InfroUtilitis";
import InfraDoctorin from "../../../components/Infrastructure/InfraDoctorin";

export default async function AboutPage({ params }) {
  return (
    <PageMessages params={params} namespaces={["HeroInfra", "Infrasturcture", "InfraTelecom", "InfroUtilitis", "InfraDoctorin"]}>
    <div>
<Hero/>
<Infra/>
<Telecom/>
<Utilities/>
<InfraDoctorin/>
    </div>
    </PageMessages>
  );
}
