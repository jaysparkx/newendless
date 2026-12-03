import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import Photo from "./Photo";
import { Checks, Eyebrow, GUTTER } from "./Section";

const SERVICES = [
  { key: "purging", photo: "n-purging" },
  { key: "testing", photo: "n-testing" },
  { key: "pipeline", photo: "n-pipeline" },
  { key: "supply", photo: "n-ln2-supply" },
  { key: "pumping", photo: "n-pumping" },
  { key: "transport", photo: "n-transport" },
];

const FLEET = [
  { key: "pumpUnit", photo: "f-pump-unit" },
  { key: "ngu", photo: "f-ngu" },
  { key: "isoTank", photo: "f-iso-tank" },
  { key: "yard", photo: "f-yard" },
  { key: "spread", photo: "f-spread" },
  { key: "booster", photo: "f-booster" },
];

export default function NitrogenServices() {
  const t = useTranslations("Nitrogen");
  const locale = useLocale();
  const techRows = t.raw("tech.rows");

  return (
    <div id="nitrogen" className="scroll-mt-24">
      {/* Intro and who we are */}
      <section className={`bg-white py-20 lg:py-28 ${GUTTER}`}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-6">
            <Eyebrow>{t("eyebrow")}</Eyebrow>
            <h2 className="text-3xl font-semibold leading-tight text-black md:text-5xl">{t("heading")}</h2>
            <p className="text-lg font-normal leading-relaxed text-black/75">{t("intro")}</p>
            <p className="inline-block rounded-full bg-dropdown px-4 py-2 text-sm font-medium text-secondary">
              {t("partner")}
            </p>
            <div className="space-y-4 border-t border-black/10 pt-6">
              <h3 className="text-xl font-semibold text-black">{t("about.heading")}</h3>
              <p className="font-normal leading-relaxed text-black/70">{t("about.text")}</p>
              <Checks items={t.raw("about.points")} />
            </div>
          </div>

          <div className="relative pb-16 lg:pb-20">
            <Photo src="n-truck" alt={t("eyebrow")} className="aspect-[4/3]" />
            <Photo
              src="n-crew"
              alt=""
              className="absolute bottom-0 end-4 aspect-[4/3] w-1/2 border-4 border-white shadow-xl sm:end-8"
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className={`bg-dropdown py-20 lg:py-28 ${GUTTER}`}>
        <div className="max-w-3xl space-y-5">
          <Eyebrow>{t("services.eyebrow")}</Eyebrow>
          <h2 className="text-3xl font-semibold leading-tight text-black md:text-5xl">{t("services.heading")}</h2>
          <p className="font-normal leading-relaxed text-black/70">{t("services.text")}</p>
        </div>
        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ key, photo }) => (
            <li key={key} className="overflow-hidden rounded-2xl bg-white">
              <Photo src={photo} alt={t(`services.items.${key}.title`)} className="aspect-[16/10] rounded-none" />
              <div className="p-6 lg:p-7">
                <h3 className="text-xl font-semibold text-black">{t(`services.items.${key}.title`)}</h3>
                <p className="mt-3 font-normal leading-relaxed text-black/70">{t(`services.items.${key}.text`)}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Technology */}
      <section className={`bg-bg py-20 text-white lg:py-28 ${GUTTER}`}>
        <div className="max-w-3xl space-y-5">
          <Eyebrow dark>{t("tech.eyebrow")}</Eyebrow>
          <h2 className="text-3xl font-semibold leading-tight md:text-5xl">{t("tech.heading")}</h2>
          <p className="font-normal leading-relaxed text-white/70">{t("tech.text")}</p>
        </div>

        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-start">
            <thead>
              <tr className="border-b border-white/20 text-main">
                <th className="w-1/5 py-4 pe-6" />
                <th scope="col" className="py-4 pe-6 text-start text-lg font-semibold">{t("tech.ln2")}</th>
                <th scope="col" className="py-4 text-start text-lg font-semibold">{t("tech.membrane")}</th>
              </tr>
            </thead>
            <tbody>
              {techRows.map((row) => (
                <tr key={row.label} className="border-b border-white/10 align-top">
                  <th scope="row" className="py-5 pe-6 text-start text-sm font-medium uppercase tracking-wide text-white/50">
                    {row.label}
                  </th>
                  <td className="py-5 pe-6 font-normal leading-relaxed text-white/85">{row.ln2}</td>
                  <td className="py-5 font-normal leading-relaxed text-white/85">{row.membrane}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {t.raw("tech.stats").map(({ value, label }) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <dt className="sr-only">{label}</dt>
              <dd className="text-3xl font-semibold text-main lg:text-4xl" dir="ltr">{value}</dd>
              <dd className="mt-2 text-sm font-normal text-white/60">{label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Fleet */}
      <section className={`bg-white py-20 lg:py-28 ${GUTTER}`}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
          <div className="space-y-6">
            <Eyebrow>{t("fleet.eyebrow")}</Eyebrow>
            <h2 className="text-3xl font-semibold leading-tight text-black md:text-5xl">{t("fleet.heading")}</h2>
            <p className="font-normal leading-relaxed text-black/70">{t("fleet.text")}</p>
            <Checks items={t.raw("fleet.points")} />

            <div className="rounded-2xl bg-dropdown p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-secondary">{t("fleet.specsTitle")}</h3>
              <dl className="mt-4 divide-y divide-black/10">
                {t.raw("fleet.specs").map(({ value, label }) => (
                  <div key={label} className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="font-normal text-black/70">{label}</dt>
                    <dd className="shrink-0 font-semibold text-black" dir="ltr">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 self-start">
            {FLEET.map(({ key, photo }) => (
              <Photo key={key} src={photo} caption={t(`fleet.captions.${key}`)} className="aspect-[4/3]" />
            ))}
          </div>
        </div>
      </section>

      {/* Industries, safety and quotation */}
      <section className={`bg-dropdown py-20 lg:py-28 ${GUTTER}`}>
        <h2 className="text-2xl font-semibold text-black md:text-3xl">{t("industries.heading")}</h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {t.raw("industries.items").map((item) => (
            <li key={item} className="rounded-full border border-black/10 bg-white px-5 py-2.5 font-normal text-black/80">
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="space-y-5 rounded-2xl bg-primary p-8 lg:p-10" style={{ backgroundColor: "#061228" }}>
            <Eyebrow dark>{t("safety.eyebrow")}</Eyebrow>
            <h2 className="text-2xl font-semibold leading-snug text-white md:text-3xl">{t("safety.heading")}</h2>
            <p className="font-normal leading-relaxed text-white/70">{t("safety.text")}</p>
            <Checks items={t.raw("safety.points")} dark />
          </div>

          <div className="flex flex-col items-start justify-center space-y-5 rounded-2xl bg-white p-8 lg:p-10">
            <h2 className="text-2xl font-semibold leading-snug text-black md:text-3xl">{t("quote.heading")}</h2>
            <p className="font-normal leading-relaxed text-black/70">{t("quote.text")}</p>
            <Link
              href={`/${locale}/contact`}
              className="rounded-full bg-main px-6 py-3 font-medium text-black transition-colors hover:bg-secondary hover:text-white"
            >
              {t("quote.button")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
