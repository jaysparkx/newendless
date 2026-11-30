import { useTranslations } from "next-intl";

export default function Process() {
  const t = useTranslations("Partners.process");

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
        </div>

        <ol className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.raw("steps").map(({ title, description }, i) => (
            <li key={title} className="border-t-2 border-main pt-6">
              <span className="text-3xl font-semibold text-secondary">{i + 1}</span>
              <h3 className="mt-3 text-xl font-semibold text-black">{title}</h3>
              <p className="mt-3 text-black/70 leading-relaxed font-normal">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
