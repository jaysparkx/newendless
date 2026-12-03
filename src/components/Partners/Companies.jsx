import { useTranslations } from "next-intl";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";

// Companies without a working public website have no url.
const COMPANIES = [
  { name: "IX Finance", logo: "/images/ixfinance.svg", url: "https://ix.finance" },
  { name: "IX Capital", logo: "/images/ixcapital.svg", url: "https://ixcapital.net" },
  { name: "ryxn.sh" },
  { name: "CompanyOS" },
  { name: "EDITH AI" },
  { name: "Horizen" },
  { name: "CS Arabia", url: "https://csarabia.co" },
  { name: "Faisalco" },
];

const CARD = "flex h-40 items-center justify-between gap-4 rounded-2xl border border-black/10 p-7";

function Wordmark({ name, logo }) {
  return (
    <span className="flex items-center gap-4" dir="ltr">
      {logo && <img src={logo} alt="" width="44" height="44" loading="lazy" className="h-11 w-11 object-contain" />}
      <span className="text-2xl font-semibold text-black">{name}</span>
    </span>
  );
}

export default function Companies() {
  const t = useTranslations("Partners.companies");

  return (
    <section className="w-full bg-white py-20 lg:py-28">
      <div className="px-4 sm:px-6 md:px-7 lg:px-8 xl:px-16">
        <p className="text-sm uppercase tracking-widest text-secondary font-semibold">{t("subheading")}</p>
        <h2 className="mt-5 text-3xl md:text-5xl font-semibold text-black leading-tight">{t("heading")}</h2>

        <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {COMPANIES.map(({ name, logo, url }) => (
            <li key={name}>
              {url ? (
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${name} – ${t("visit")}`}
                  className={`${CARD} group transition-colors hover:border-secondary`}
                >
                  <Wordmark name={name} logo={logo} />
                  <ArrowUpRightIcon
                    className="h-5 w-5 shrink-0 text-black/40 transition-colors group-hover:text-secondary"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <div className={CARD}>
                  <Wordmark name={name} />
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
