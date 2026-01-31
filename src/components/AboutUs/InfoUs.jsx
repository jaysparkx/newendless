"use client";

import React, { useMemo, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { MdMiscellaneousServices } from "react-icons/md";

// icons can't be in JSON => map iconId -> component
const ICONS = {
  services: MdMiscellaneousServices,
};

export default function TemplatesSection() {
  const t = useTranslations("aboutinfo");
  const locale = useLocale();
  const isArabic = locale === "ar";

  const sectionTitle = t("sectionTitle");
  const sectionSubtitle = t("sectionSubtitle");
  const backgroundImage = t("backgroundImage");

  // lanes from JSON
  const lanes = useMemo(() => {
    const raw = t.raw("lanes") || [];
    return raw.map((lane) => ({
      ...lane,
      Icon: ICONS[lane.iconId] || MdMiscellaneousServices,
    }));
  }, [t]);

  const [active, setActive] = useState(lanes?.[0]?.id || "epc");

  const activeLane = useMemo(
    () => lanes.find((l) => l.id === active) || lanes[0],
    [active, lanes]
  );

  const ActiveIcon = activeLane?.Icon || MdMiscellaneousServices;

  if (!lanes?.length) return null;

  return (
    <section
      className="w-full py-20 px-4 flex flex-col items-center relative"
      dir={isArabic ? "rtl" : "ltr"}
      style={{
        backgroundImage: `url('${backgroundImage}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/25 z-0" />

      {/* Title */}
      <div className="relative z-10 text-center mb-12">
        <h2 className="text-4xl font-bold text-main mb-2">{sectionTitle}</h2>
        <p className="text-white/90 text-lg">{sectionSubtitle}</p>
      </div>

      {/* ========================= */}
      {/* XS + SM + MD: Button Tabs (CLICK) */}
      {/* ========================= */}
      <div className="relative z-10 w-full max-w-6xl block lg:hidden">
        {/* Tabs buttons */}
        <div className="flex flex-wrap gap-3 justify-center">
          {lanes.map((lane) => {
            const isActive = active === lane.id;
            return (
              <button
                key={lane.id}
                type="button"
                onClick={() => setActive(lane.id)}
                className={[
                  "px-4 py-2 rounded-full transition-all duration-300 text-sm font-semibold",
                  "border",
                  isActive
                    ? "bg-white text-gray-900 border-white"
                    : "bg-white/20 text-white border-white/30 hover:bg-white/30",
                ].join(" ")}
              >
                {lane.label}
              </button>
            );
          })}
        </div>

        {/* Active content card */}
        <div className="mt-6 overflow-hidden rounded-xl bg-white/85">
          <div className="min-h-0 p-4 flex flex-col md:flex-row gap-4">
            {/* Text */}
            <div className="md:w-[320px] md:shrink-0 flex flex-col">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 shrink-0">
                  <ActiveIcon className="w-9 h-9 text-secondary" />
                </div>
                <div className="font-semibold text-gray-900 text-lg">
                  {activeLane.title}
                </div>
              </div>

              <div className="mt-3 text-gray-700 text-sm leading-snug">
                {activeLane.description}
              </div>
            </div>

            {/* Image */}
            <div className="flex-1 min-w-0 overflow-hidden rounded-lg h-[260px] md:h-[520px]">
              <img
                src={activeLane.image}
                alt={activeLane.label}
                className="w-full h-full object-cover"
                draggable={false}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ========================= */}
      {/* LG + XL: Hover Lanes */}
      {/* ========================= */}
      <div className="relative z-10 w-full max-w-6xl hidden lg:flex gap-3 justify-center h-[600px]">
        {lanes.map((lane) => {
          const isActive = active === lane.id;
          const Icon = lane.Icon;

          return (
            <div
              key={lane.id}
              onMouseEnter={() => setActive(lane.id)}
              className="relative h-full overflow-hidden rounded-xl bg-white/80 transition-all duration-700 ease-out flex"
              style={{
                flex: isActive ? "0 0 940px" : "0 0 60px",
                minWidth: 0,
              }}
            >
              {/* Vertical label (only when collapsed) */}
              {!isActive && (
                <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-center z-20">
                  <span className="rotate-[-90deg] text-gray-700 text-xl font-medium whitespace-nowrap">
                    {lane.label}
                  </span>
                </div>
              )}

              {/* Content */}
              <div
                className={[
                  "h-full min-h-0 flex-1 transition-all duration-500",
                  isActive ? "opacity-100" : "opacity-0 pointer-events-none",
                ].join(" ")}
              >
                <div className="h-full min-h-0 flex gap-4 p-4">
                  {/* Left: Text */}
                  <div className="w-[320px] shrink-0 flex flex-col">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 shrink-0">
                        <Icon className="w-9 h-9 text-secondary" />
                      </div>

                      <div className="font-semibold text-gray-900 text-lg">
                        {lane.title}
                      </div>
                    </div>

                    <div className="mt-3 text-gray-700 text-sm leading-snug">
                      {lane.description}
                    </div>
                  </div>

                  {/* Right: Image */}
                  <div className="flex-1 min-w-0 overflow-hidden rounded-lg">
                    <img
                      src={lane.image}
                      alt={lane.label}
                      className="w-full h-full object-cover"
                      draggable={false}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
