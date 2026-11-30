import PageMessages from "../../../components/common/PageMessages";

import React from "react";
import Hero from "../../../components/DefensePage/HeroSection";
import Defense from "../../../components/DefensePage/Defense";
import DefenseIntilg from "../../../components/DefensePage/DefenseIntilg";
import DefenseCyber from "../../../components/DefensePage/DefenseCyber";
import Dectrorin from "../../../components/DefensePage/Doctrine";

export default async function AboutPage({ params }) {
  return (
    <PageMessages params={params} namespaces={["HeroDenees", "Defense", "DefensIntell", "DefenseCyber", "DefenseDoctorin"]}>
    <div>
<Hero/>
<Defense/>
<DefenseIntilg/>
<DefenseCyber/>
<Dectrorin/>
    </div>
    </PageMessages>
  );
}
