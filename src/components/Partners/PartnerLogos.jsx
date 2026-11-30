import { useTranslations } from "next-intl";

// Same companies as the home page "Trusted by" slider.
const COMPANIES = [
  { name: "Saudi Aramco", logo: "aramcologo.webp" },
  { name: "Sinopec", logo: "sinologo.webp" },
  { name: "Larsen & Toubro", logo: "lashenlogo.svg" },
  { name: "Técnicas Reunidas", logo: "techlogo.webp" },
  { name: "Kent", logo: "kentlogo.webp" },
  { name: "Al Khafji Joint Operations", logo: "kjologo.webp" },
  { name: "SEPCO", logo: "seplogo.webp" },
  { name: "Nesma & Partners", logo: "nesmalogo.webp" },
  { name: "alfanar", logo: "alfanarlogo.webp" },
  { name: "S-Chem", logo: "schem.webp" },
  { name: "C.A.T. Group", logo: "catlogo.webp" },
  { name: "ROSEN", logo: "rosenlogo.svg" },
  { name: "Zamil Offshore", logo: "zamillogo.webp" },
  { name: "Rezayat Group", logo: "reyztlogo.svg" },
  { name: "Denys Arabia", logo: "drnyslogo.webp" },
  { name: "Al Rushaid Construction", logo: "arlogo.webp" },
  { name: "Bin Quraya Construction", logo: "binlogo.webp" },
  { name: "SISCO", logo: "siscologo.webp" },
  { name: "ZOMCO", logo: "zomcologo.webp" },
  { name: "NSH", logo: "nshlogo.webp" },
  { name: "CCSA", logo: "ccsalogo.svg" },
  { name: "CNSA", logo: "cnsalogo.svg" },
  { name: "CPSA", logo: "cpsalogo.svg" },
  { name: "CWSA", logo: "cwsalogo.svg" },
];

export default function PartnerLogos() {
  const t = useTranslations("Trusted");

  return (
    <section className="w-full bg-dropdown py-20 lg:py-28">
      <div className="px-4 sm:px-6 md:px-7 lg:px-8 xl:px-16">
        <h2 className="text-center text-2xl lg:text-4xl font-medium text-black">
          {t("title")} <span className="text-secondary">{t("highlight")}</span> {t("subtitle")}
        </h2>

        <ul className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {COMPANIES.map(({ name, logo }) => (
            <li
              key={logo}
              className="flex h-28 items-center justify-center rounded-xl bg-white p-5"
            >
              <img
                src={`/images/${logo}`}
                alt={name}
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
