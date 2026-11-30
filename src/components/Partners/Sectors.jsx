import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

// "agricultrue" is the live route's spelling.
const SECTOR_ROUTES = [
  "oil",
  "technology",
  "finance",
  "government",
  "energy",
  "fintech",
  "medical",
  "infrastructure",
  "defense",
  "industry",
  "agricultrue",
  "commerce",
];

export default function Sectors() {
  const t = useTranslations("Partners.sectors");
  const locale = useLocale();
  const names = t.raw("names");

  return (
    <section className="w-full bg-bg py-20 lg:py-28">
      <div className="px-4 sm:px-6 md:px-7 lg:px-8 xl:px-16">
        <div className="max-w-3xl space-y-5">
          <p className="text-sm uppercase tracking-widest text-main font-semibold">
            {t("subheading")}
          </p>
          <h2 className="text-3xl md:text-5xl font-semibold text-white leading-tight">
            {t("heading")}
          </h2>
          <p className="text-white/70 leading-relaxed font-normal">{t("paragraph")}</p>
        </div>

        <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10">
          {SECTOR_ROUTES.map((route) => (
            <li key={route} className="border-b border-white/15">
              <Link
                href={`/${locale}/${route}`}
                className="group flex items-center justify-between py-5 text-lg text-white transition-colors hover:text-main"
              >
                {names[route]}
                <ArrowRightIcon
                  className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
