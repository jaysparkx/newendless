import HeroSection from "../../components/home/HeroSection.jsx";

import TrustedSlider from "../../components/home/TrustedSlider.jsx";
import AboutSection from "../../components/home/AboutSection.jsx";
import Brief from "../../components/home/Services.jsx";
import EmpowerSection from "../../components/home/EmpowerSection.jsx";
import Ask from "../../components/home/Ask.jsx";
import CTASection from "../../components/home/CTASection.jsx";

export async function generateStaticParams() {
  return [{ locale: "en" }, { locale: "ar" }];
}

export default function Home() {
  return (
    <main>
      <HeroSection  />

      <AboutSection />
      
      <Brief />
      <EmpowerSection />
      <TrustedSlider />
      <Ask />
      <CTASection />
    </main>
  );
}
