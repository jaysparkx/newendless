import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import HeroLayout from "../common/HeroLayout";
import LetsTalkButton from "../common/letsTalkBtn";

export default function HeroSection() {
  const t = useTranslations("Partners.hero");
  const locale = useLocale();

  return (
    <HeroLayout
      videoSrc="https://res.cloudinary.com/dupanjslv/video/upload/v1765693727/oilvideo_ohdtek.mp4"
      poster="https://res.cloudinary.com/dupanjslv/image/upload/v1765692224/oilhero_fcqsku.png"
    >
      <p
        className="col-span-12 text-white font-light text-sm lg:text-base"
      >
        {t("subheading")}
      </p>

      <h1
        className="col-span-12 lg:col-span-10 2xl:col-span-7 text-white text-4xl sm:text-5xl lg:text-7xl font-medium leading-tight"
      >
        {t("heading1")} <br /> {t("heading2")}
      </h1>

      <div
        className="col-span-12 lg:col-span-10 2xl:col-start-8 2xl:col-span-5 flex flex-col justify-evenly space-y-4 2xl:space-y-6"
      >
        <p className="text-white text-base font-normal">{t("paragraph")}</p>
        <div className="flex">
          <Link href={`/${locale}/contact`}>
            <LetsTalkButton />
          </Link>
        </div>
      </div>
    </HeroLayout>
  );
}
