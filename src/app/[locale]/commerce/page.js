import PageMessages from "../../../components/common/PageMessages";

import React from "react";
import Hero from "../../../components/Commerce/Hero";
import Commerce from "../../../components/Commerce/Commerce";
import RetailComm from "../../../components/Commerce/RetailComm";
import LogisticsComm from "../../../components/Commerce/LogisticsComm";
import Dortin from "../../../components/Commerce/Dortin";

export default async function AboutPage({ params }) {
  return (
    <PageMessages params={params} namespaces={["HeroCommerce", "Commerce", "RetailComm", "LogisticsComm", "CommDoctorin"]}>
    <div>
<Hero/>
<Commerce/>
<RetailComm/>
<LogisticsComm/>
<Dortin/>
    </div>
    </PageMessages>
  );
}
