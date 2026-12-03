import { useTranslations } from "next-intl";
import Photo from "./Photo";
import { Checks, Eyebrow, GUTTER } from "./Section";

const GROUP_PHOTOS = ["p-ili", "p-crew", "p-launcher"];
const GROUP_CAPTIONS = ["ili", "crew", "launcher"];
const PSC_PHOTOS = ["install", "pipeline", "fju", "hpu"];
const PSC_FILES = { install: "p-install", pipeline: "p-pipeline", fju: "p-fju", hpu: "p-hpu" };

export default function PipelineServices() {
  const t = useTranslations("Pipeline");

  return (
    <div id="pipeline" className="scroll-mt-24">
      <section className={`bg-white py-20 lg:py-28 ${GUTTER}`}>
        <div className="max-w-3xl space-y-5">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h2 className="text-3xl font-semibold leading-tight text-black md:text-5xl">{t("heading")}</h2>
          <p className="font-normal leading-relaxed text-black/70">{t("text")}</p>
        </div>

        <h3 className="mt-12 text-sm font-semibold uppercase tracking-wide text-secondary">{t("steps.heading")}</h3>
        <ol className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-9">
          {t.raw("steps.items").map((step, i) => (
            <li key={step} className="rounded-xl border-t-2 border-main bg-dropdown px-4 pb-4 pt-3">
              <span className="text-sm font-semibold text-secondary">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-1 text-[15px] font-medium leading-snug text-black">{step}</p>
            </li>
          ))}
        </ol>

        <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.raw("groups").map(({ title, items }, i) => (
            <li key={title} className="overflow-hidden rounded-2xl border border-black/10">
              <Photo
                src={GROUP_PHOTOS[i]}
                caption={t(`captions.${GROUP_CAPTIONS[i]}`)}
                className="aspect-[16/10] rounded-none"
              />
              <div className="space-y-4 p-6 lg:p-7">
                <h3 className="text-xl font-semibold text-black">{title}</h3>
                <Checks items={items} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="psc" className={`scroll-mt-24 bg-bg py-20 text-white lg:py-28 ${GUTTER}`}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-6">
            <Eyebrow dark>{t("psc.eyebrow")}</Eyebrow>
            <h2 className="text-3xl font-semibold leading-tight md:text-5xl">{t("psc.heading")}</h2>
            <p className="font-normal leading-relaxed text-white/70">{t("psc.text")}</p>
            <Checks items={t.raw("psc.benefits")} dark />
          </div>

          <div className="grid grid-cols-2 gap-4 self-start">
            {PSC_PHOTOS.map((key) => (
              <Photo key={key} src={PSC_FILES[key]} caption={t(`psc.captions.${key}`)} className="aspect-[4/3]" />
            ))}
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {t.raw("psc.stats").map(({ value, label }) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <dt className="sr-only">{label}</dt>
              <dd className="text-3xl font-semibold text-main lg:text-4xl">{value}</dd>
              <dd className="mt-2 text-sm font-normal text-white/60">{label}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
