"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { cldImage } from "../../lib/cloudinary";
import { useTranslations, useLocale } from "next-intl";

export default function TestimonialCarousel() {
  const t = useTranslations("TestimonialsSection");
  const locale = useLocale();

  // Determine direction from locale (stable on first render)
  const isRTL = locale === "ar";

  const slideKeys = ["one", "two", "three", "four", "five"];

  const slides = useMemo(
    () =>
      slideKeys.map((key, idx) => ({
        id: String(idx + 1),
        personName: t(`slides.${key}.personName`),
        personTitle: t(`slides.${key}.personTitle`),
        avatarSrc: t(`slides.${key}.avatarSrc`),
        brandName: t(`slides.${key}.brandName`),
        brandTagline: t(`slides.${key}.brandTagline`),
        quote: t(`slides.${key}.quote`),
      })),
    [t]
  );

  // Clones for seamless loop: [last, ...real, first]
  const extended = useMemo(() => {
    if (!slides.length) return [];
    return [slides[slides.length - 1], ...slides, slides[0]];
  }, [slides]);

  const [index, setIndex] = useState(1);
  const [animate, setAnimate] = useState(true);

  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);

  const isTransitioningRef = useRef(false);

  const realCount = slides.length;

  // Active dot
  const activeDot = (() => {
    let i = index - 1;
    if (i < 0) i = realCount - 1;
    if (i >= realCount) i = 0;
    return i;
  })();

  const goNext = () => {
    if (realCount <= 1) return;
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;
    setAnimate(true);
    setIndex((i) => i + 1);
  };

  const goPrev = () => {
    if (realCount <= 1) return;
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;
    setAnimate(true);
    setIndex((i) => i - 1);
  };

  const goToDot = (dotIdx) => {
    if (realCount <= 1) return;
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;
    setAnimate(true);
    setIndex(dotIdx + 1);
  };

  // Autoplay every 5s
  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    if (!isPaused && realCount > 1) {
      intervalRef.current = setInterval(() => {
        goNext();
      }, 5000);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPaused, realCount]);

  const onTransitionEnd = () => {
    isTransitioningRef.current = false;

    if (index === realCount + 1) {
      setAnimate(false);
      setIndex(1);
      requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
    }

    if (index === 0) {
      setAnimate(false);
      setIndex(realCount);
      requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
    }
  };

  // Flip translate sign based on direction
  const translate = (isRTL ? 1 : -1) * index * 100;

  return (
    <section
      className="w-full bg-white pt-5"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-6 py-10 bg-drobdown">
        {/* Title */}
        <div className="text-center mb-12">
          <p className="text-secondary text-xl ">{t("titleone")}</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-primary font-bold leading-tight mb-2">
            {t("titletwo")}
          </h2>
        </div>

        <div className="rounded-[22px] bg-drobdown">
          {/* OUTER (fixed height on lg+) */}
          <div className="flex flex-col gap-6 md:flex-row md:items-stretch lg:h-[520px]">
            {/* CAROUSEL VIEWPORT */}
            <div className="relative w-full overflow-hidden rounded-[22px]">
              {/* TRACK */}
              <div
                className={[
                  "flex w-full",
                  animate
                    ? "transition-transform duration-700 ease-in-out"
                    : "transition-none",
                ].join(" ")}
                style={{ transform: `translateX(${translate}%)` }}
                onTransitionEnd={onTransitionEnd}
              >
                {extended.map((slide, i) => (
                  <div key={`${slide.id}-${i}`} className="w-full flex-shrink-0">
                    {/* SLIDE ROW */}
                    <div className="flex flex-col gap-6 md:flex-row md:items-stretch lg:h-[520px]">
                      {/* LEFT */}
                      <div className="w-full md:w-[340px] md:h-full lg:h-full">
                        <div className="flex h-full flex-col">
                          <div className="flex gap-4 md:flex-col md:gap-0 h-full">
                            {/* image */}
                            <div
                              className="relative overflow-hidden rounded-[18px] bg-neutral-100
                                         h-[110px] w-[110px]
                                         sm:h-[120px] sm:w-[120px]
                                         md:h-[260px] md:w-full"
                            >
                              <Image
                                src={cldImage(slide.avatarSrc, 640)}
                                alt={slide.personName.replace("\n", " ")}
                                fill
                                className="object-cover"
                                priority={i === index}
                              />
                              <div className="pointer-events-none absolute inset-0 opacity-[0.10]  [background-size:3px_3px]" />
                            </div>

                            {/* name */}
                            <div className="flex-1 rounded-[18px] bg-neutral-900 px-5 py-5 text-white flex flex-col justify-end md:mt-4 md:px-6 md:py-7">
                              <h3 className="whitespace-pre-line font-semibold leading-[1.06] tracking-[-0.02em]
                                             text-[22px] sm:text-[24px] md:text-[34px]">
                                {slide.personName}
                              </h3>
                              <p className="mt-3 text-[12px] font-medium text-white/55 md:mt-4 md:text-[14px]">
                                {slide.personTitle}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* RIGHT */}
                      <div className="w-full flex-1 md:h-full lg:h-full">
                        <div className="relative h-full overflow-hidden rounded-[18px] bg-neutral-100 px-6 py-6 sm:px-8 sm:py-8 md:px-10 md:py-10">
                          <div className="flex items-start gap-3">
                            <div className="leading-none">
                              <div className="font-semibold tracking-[0.22em] text-neutral-800 text-[16px] sm:text-[18px] md:text-[20px]">
                                {slide.brandName}
                              </div>
                              <div className="mt-1 font-semibold tracking-[0.18em] text-neutral-500 text-[9px] sm:text-[10px]">
                                {slide.brandTagline}
                              </div>
                            </div>
                          </div>

                          <p className="mt-7 md:mt-10 max-w-[900px] font-medium leading-[1.25] tracking-[-0.02em] text-neutral-900
                                        text-[18px] sm:text-[22px] md:text-[28px] lg:text-[34px]">
                            {slide.quote}
                          </p>

                          <div className="pointer-events-none absolute inset-0 rounded-[18px] ring-1 ring-black/5" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Controls (arrows + dots) */}
          <div className="mt-8 flex items-center justify-center gap-6">
            <button
              onClick={isRTL ? goNext : goPrev}
              className="grid h-12 w-12 place-items-center rounded-[10px] border border-neutral-200 bg-white shadow-sm transition hover:bg-neutral-50 active:scale-[0.98]"
              aria-label={isRTL ? "Next" : "Previous"}
            >
              <span className="text-[20px] leading-none">{isRTL ? "→" : "←"}</span>
            </button>

            <div className="flex items-center gap-3">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goToDot(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={[
                    "h-2 w-2 rounded-full transition",
                    idx === activeDot
                      ? "bg-neutral-900"
                      : "bg-neutral-300 hover:bg-neutral-400",
                  ].join(" ")}
                />
              ))}
            </div>

            <button
              onClick={isRTL ? goPrev : goNext}
              className="grid h-12 w-12 place-items-center rounded-[10px] border border-neutral-200 bg-white shadow-sm transition hover:bg-neutral-50 active:scale-[0.98]"
              aria-label={isRTL ? "Previous" : "Next"}
            >
              <span className="text-[20px] leading-none">{isRTL ? "←" : "→"}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
