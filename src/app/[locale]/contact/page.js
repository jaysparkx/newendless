import PageMessages from "../../../components/common/PageMessages";

import React from "react";
import Contact from "../../../components/common/contactUs.jsx";




export default async function AboutPage({ params }) {
  return (
    <PageMessages params={params} namespaces={["contact"]}>
    <div>
<Contact/>

    </div>
    </PageMessages>
  );
}
