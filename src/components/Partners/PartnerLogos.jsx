import { useTranslations } from "next-intl";

// Same companies as the home page "Trusted by" slider.
const COMPANIES = [
  { name: "Saudi Aramco", logo: "aramcologo.png" },
  { name: "Sinopec", logo: "sinologo.png" },
  { name: "Larsen & Toubro", logo: "lashenlogo.svg" },
  { name: "Técnicas Reunidas", logo: "techlogo.svg" },
  { name: "Kent", logo: "kentlogo.png" },
  { name: "Al Khafji Joint Operations", logo: "kjologo.png" },
  { name: "SEPCO", logo: "seplogo.png" },
  { name: "Nesma & Partners", logo: "nesmalogo.png" },
  { name: "alfanar", logo: "alfanarlogo.png" },
  { name: "S-Chem", logo: "schem.png" },
  { name: "C.A.T. Group", logo: "catlogo.webp" },
  { name: "ROSEN", logo: "rosenlogo.svg" },
  { name: "Zamil Offshore", logo: "zamillogo.png" },
  { name: "Rezayat Group", logo: "reyztlogo.svg" },
  { name: "Denys Arabia", logo: "drnyslogo.png" },
  { name: "Al Rushaid Construction", logo: "arlogo.png" },
  { name: "Bin Quraya Construction", logo: "binlogo.png" },
  { name: "SISCO", logo: "siscologo.png" },
  { name: "ZOMCO", logo: "zomcologo.png" },
  { name: "NSH", logo: "nshlogo.png" },
  { name: "CCSA", logo: "ccsalogo.svg" },
  { name: "CNSA", logo: "cnsalogo.svg" },
  { name: "CPSA", logo: "cpsalogo.svg" },
  { name: "CWSA", logo: "cwsalogo.svg" },
];

export default function PartnerLogos() {
  const t = useTranslations("Trusted");

  return (
    <section className="w-full bg-white py-20 lg:py-28">
      <div className="px-4 sm:px-6 md:px-7 lg:px-8 xl:px-16">
        <h2 className="text-center text-2xl lg:text-4xl font-medium text-black">
          {t("title")} <span className="text-secondary">{t("highlight")}</span> {t("subtitle")}
        </h2>

        <ul className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {COMPANIES.map(({ name, logo }) => (
            <li
              key={logo}
              className="flex h-28 items-center justify-center rounded-xl border border-black/10 p-5"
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
