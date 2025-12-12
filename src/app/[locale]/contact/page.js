
import React from "react";
import Contact from "../../../components/common/contactUs.jsx";




export const generateStaticParams = async () => {
  return [
    { locale: "en" },
    { locale: "ar" },
 
  ];
};

export default function AboutPage() {
  return (
    <div>
<Contact/>

    </div>
  );
}
