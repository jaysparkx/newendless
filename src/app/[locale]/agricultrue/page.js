import PageMessages from "../../../components/common/PageMessages";

import React from "react";
import Hero from "../../../components/Agricultrue/Hero";
import Agriculture from "../../../components/Agricultrue/Agriculture";
import Biological from "../../../components/Agricultrue/Biological";
import Predactive from "../../../components/Agricultrue/Predactive";
import Doctrin from "../../../components/Agricultrue/Doctrin";
export default async function AboutPage({ params }) {
  return (
    <PageMessages params={params} namespaces={["HeroArgi", "Agriculture", "Biological", "Predict", "AgriDoctorin"]}>
    <div>
<Hero/>
<Agriculture/>
<Biological/>
<Predactive/>
<Doctrin/>
    </div>
    </PageMessages>
  );
}
