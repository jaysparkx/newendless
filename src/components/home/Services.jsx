"use client";

import Image from "next/image";
import { cldImage } from "../../lib/cloudinary";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import Link from "next/link";

export default function SolutionsScroll() {
  const t = useTranslations("Services");
  const sections = t.raw("sections");
  const lang = t.locale;
  const locale = useLocale();

  return (
    <div className="w-full  md:w-full mx-auto relative z-30  bg-dropdown">
      <div className="hidden md:block">
        <div className="relative min-h-[400vh]">
          {sections.map((section, index) => (
            <div
              key={index}
              className="sticky h-screen "
              style={{
                top: `${index * 10}vh`,
              }}
            >
              <div className="relative h-full rounded-lg overflow-hidden">
                <Image
                  src={cldImage(section.img, 1600)}
                  alt={section.title}
                  fill
                  unoptimized
                  style={{
                    objectFit: "cover",
                    objectPosition: "center",
                    borderRadius: "inherit",
                  }}
                />
                <div className="absolute inset-0 bg-black/30"></div>
                <div className="relative z-10 h-full flex flex-col items-start justify-start p-4 lg:p-12">
                  <h3 className="text-4xl md:text-5xl text-white font-normal mb-4 font-poppins">
                    {section.title}
                  </h3>
                  <p className="text-white text-base max-w-lg mb-12 font-normal font-poppins">
                    {section.text}
                  </p>
                  <Link
                    className="font-sans inline-flex text-base items-center justify-center bg-white text-black px-6 py-3 rounded-full font-normal hover:bg-global-blue hover:text-secondary transition-colors"
                    href={`/${locale}${section.href}`}
                  >
                    {section.button}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="md:hidden w-full  mx-auto space-y-6 ">
        {sections.map((section, index) => (
          <div
            key={index}
            className="relative h-[60vh] rounded-lg overflow-hidden"
          >
            <div className="relative h-full">
              <Image
                src={cldImage(section.img, 1600)}
                alt={section.title}
                fill
                unoptimized
                style={{
                  objectFit: "cover",
                  objectPosition: "center",
                  borderRadius: "inherit",
                }}
              />
              <div className="absolute inset-0 bg-black/30"></div>
              <div className="relative z-10 h-full flex flex-col items-start justify-start p-4">
                <h3 className="text-3xl text-white font-normal mb-4 font-poppins">
                  {section.title}
                </h3>
                <p className="text-white text-base max-w-lg mb-12 font-normal font-poppins">
                  {section.text}
                </p>
                <a
                  className="font-sans inline-flex text-sm items-center justify-center bg-white text-black px-5 py-2 rounded-full font-normal hover:bg-global-blue hover:text-secondary transition-colors"
                  href={`/${locale}${section.href}`}
                >
                  {section.button}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
