import PageMessages from "../../../components/common/PageMessages";

import React from "react";
import Hero from "../../../components/Industry/HeroSection";
import Industry from "../../../components/Industry/Industry";
import AutoIndustry from "../../../components/Industry/AutoIndustry";
import SubchIndustry from "../../../components/Industry/SubchIndustry";
import Doctrin from "../../../components/Industry/Doctrin";
export default async function AboutPage({ params }) {
  return (
    <PageMessages params={params} namespaces={["HeroIndustry", "Industry", "AutoIndustry", "SubchIndustry", "IndustryDoctorin"]}>
    <div>
<Hero/>
<Industry/>
<AutoIndustry/>
<SubchIndustry/>
<Doctrin/>
    </div>
    </PageMessages>
  );
}
