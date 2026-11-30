import { useTranslations } from "next-intl";
import {
  BanknotesIcon,
  BuildingOffice2Icon,
  CpuChipIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/outline";

const ICONS = {
  investors: BanknotesIcon,
  contractors: BuildingOffice2Icon,
  technology: CpuChipIcon,
  operators: WrenchScrewdriverIcon,
};

export default function Models() {
  const t = useTranslations("Partners.models");

  return (
    <section className="w-full bg-dropdown py-20 lg:py-28">
      <div className="px-4 sm:px-6 md:px-7 lg:px-8 xl:px-16">
        <div className="max-w-3xl space-y-5">
          <p className="text-sm uppercase tracking-widest text-secondary font-semibold">
            {t("subheading")}
          </p>
          <h2 className="text-3xl md:text-5xl font-semibold text-black leading-tight">
            {t("heading")}
          </h2>
          <p className="text-black/70 leading-relaxed font-normal">{t("paragraph")}</p>
        </div>

        <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {t.raw("items").map(({ id, title, description }) => {
            const Icon = ICONS[id];
            return (
              <li key={id} className="rounded-2xl bg-white p-7 lg:p-9">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-main">
                  <Icon className="h-6 w-6 text-black" aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-black">{title}</h3>
                <p className="mt-3 text-black/70 leading-relaxed font-normal">{description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
