"use client";

import React, { useMemo, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { MdMiscellaneousServices } from "react-icons/md";


/** ---------------------------
 *  Reusable Vertical Flow
 *  --------------------------*/
function VerticalFlow({ steps }) {
  return (
    <div className="w-full h-full bg-[#f6f7fb] rounded-lg p-4 overflow-auto">
      <div className="flex flex-col items-center">
        {steps.map((step, i) => {
          const Icon = step.icon;
          const isLast = i === steps.length - 1;

          return (
            <React.Fragment key={i}>
              {/* Card */}
              <div className="w-full rounded-xl bg-white px-5 py-4 shadow-[0_10px_30px_rgba(15,23,42,0.10)]">
                
                {/* Title row (ICON + TITLE) */}
                <div className="flex items-center gap-4">
                  <div
                    className={[
                      "flex h-10 w-10 items-center justify-center rounded-lg",
                      step.color === "emerald"
                        ? "bg-emerald-50 text-emerald-600"
                        : step.color === "violet"
                        ? "bg-violet-50 text-violet-600"
                        : step.color === "sky"
                        ? "bg-sky-50 text-sky-600"
                        : "bg-slate-50 text-slate-700",
                    ].join(" ")}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <p className="text-sm font-medium text-slate-900">
                    {step.title}
                  </p>
                </div>

                {/* Description (زي ما كانت) */}
                <p className="text-sm font-medium text-slate-900 mt-3">
                  {step.description}
                </p>
              </div>

              {/* Arrow in center */}
              {!isLast && (
                <div className="flex flex-col items-center">
                  <div className="h-3 border-l-2 border-dashed border-sky-300" />
                  <div className="h-3 border-l-2 border-dashed border-sky-300" />
                  <span className="text-sky-300 text-lg leading-none">↓</span>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

/** ---------------------------
 *  Data
 *  --------------------------*/
const lanes = [
  {
    id: "epc",
    label: "EPC Services",
    title: "EPC Services",
    description:
      "Delivering integrated EPC solutions covering design, execution, quality, safety, and workforce development across the entire project lifecycle.",
    Icon: MdMiscellaneousServices,
    flowSteps: [
      {
        title: "Turnkey Solutions",
        icon: FiFileText,
        color: "emerald",
        description:
          "Delivering complete project delivery from design to execution, ensuring all components are integrated seamlessly",
      },
      {
        title: "Project Execution",
        icon: FiDatabase,
        color: "slate",
        description:
          "Overseeing all phases of construction, ensuring compliance with local regulations and international standards.",
      },
      {
        title: "Quality Assurance and Safety Management",
        icon: FiGlobe,
        color: "slate",
        description:
          "Implementing rigorous quality assurance processes throughout the project lifecycle, adhering to ISO 9001 principles, and maintaining a safe working environment through comprehensive safety management practices, including compliance with ISO 45001 regulations",
      },
      {
        title: "Training and Development",
        icon: FiPackage,
        color: "sky",
        description:
          "Providing training for local staff on industry best practices, safety protocols, and operational efficiency, including testing and commissioning procedures.",
      },
    ],
  },
  {
    id: "epcm",
    label: "EPCM Services",
    title: "EPCM Services",
    description:
      "Integrated EPCM services for efficient, high-quality, and compliant infrastructure and oil & gas projects.",
    Icon: MdMiscellaneousServices,
    flowSteps: [
      { title: "Master and House BOLs received", icon: FiFileText, color: "emerald" },
      { title: "Extract data", icon: FiDatabase, color: "slate" },
      { title: "Get shipments from TMS", icon: FiTruck, color: "violet" },
      { title: "Transform data format", icon: FiRefreshCw, color: "slate" },
      { title: "Enrich data with port codes and leg info", icon: FiGlobe, color: "slate" },
      { title: "Create shipment consolidation", icon: FiPackage, color: "sky" },
    ],
  },
  {
    id: "facility",
    label: "Facility Management and Maintenance",
    title: "Facility Management and Maintenance",
    description:
      "We provide efficient facility management and maintenance services, including inspections, emergency response, and preventive and corrective maintenance, ensuring safe and reliable operations in compliance with ISO 41001 standards.",
    Icon: MdMiscellaneousServices,
    flowSteps: [
      { title: "Routine Inspections", icon: FiFileText, color: "emerald" },
      { title: "Preventive Maintenance", icon: FiRefreshCw, color: "slate" },
      { title: "Corrective Maintenance", icon: FiDatabase, color: "slate" },
      { title: "Emergency Response", icon: FiTruck, color: "violet" },
      { title: "Reporting & Compliance", icon: FiGlobe, color: "slate" },
      { title: "Continuous Improvement", icon: FiPackage, color: "sky" },
    ],
  },
  {
    id: "sector",
    label: "Sector Coverage",
    title: "Sector Coverage",
    description:
      "Endless Building Company’s expertise spans a diverse array of sectors, ensuring that we can meet the unique demands of each industry, including:",
    Icon: MdMiscellaneousServices,
    flowSteps: [
      { title: "Oil & Gas", icon: FiFileText, color: "emerald" },
      { title: "Electricity & Energy", icon: FiDatabase, color: "slate" },
      { title: "Water Resources & Infrastructure", icon: FiGlobe, color: "slate" },
      { title: "Civil Construction & Infrastructure", icon: FiPackage, color: "sky" },
    ],
  },
];

export default function TemplatesSection() {
  const [active, setActive] = useState("epc");

  const activeLane = useMemo(
    () => lanes.find((l) => l.id === active) || lanes[0],
    [active]
  );

  const ActiveIcon = activeLane.Icon;

  return (
    <section
      className="w-full py-20 px-4 flex flex-col items-center relative"
      style={{
        backgroundImage:
          "url('https://cdn.prod.website-files.com/683b2c2507268b0778db41c8/683eb83f646d959ffaf53e84_Features.avif')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/25 z-0" />

      {/* Title */}
      <div className="relative z-10 text-center mb-12">
        <h2 className="text-4xl font-bold text-main mb-2">Our Company</h2>
        <p className="text-white/90 text-lg">
          Building solutions delivered with precision and care
        </p>
      </div>

      {/* XS + SM + MD */}
      <div className="relative z-10 w-full max-w-6xl block lg:hidden">
        <div className="flex flex-wrap gap-3 justify-center">
          {lanes.map((lane) => {
            const isActive = active === lane.id;
            return (
              <button
                key={lane.id}
                onClick={() => setActive(lane.id)}
                className={[
                  "px-4 py-2 rounded-full transition-all duration-300 text-sm font-semibold border",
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

        <div className="mt-6 overflow-hidden rounded-xl bg-white/85">
          <div className="min-h-0 p-4 flex flex-col md:flex-row gap-4">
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

            <div className="flex-1 min-w-0 overflow-hidden rounded-lg h-[320px] md:h-[520px]">
              <VerticalFlow steps={activeLane.flowSteps} />
            </div>
          </div>
        </div>
      </div>

      {/* LG + XL */}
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
              {!isActive && (
                <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-center z-20">
                  <span className="rotate-[-90deg] text-gray-700 text-xl font-medium whitespace-nowrap">
                    {lane.label}
                  </span>
                </div>
              )}

              <div
                className={`h-full min-h-0 flex-1 transition-all duration-500 ${
                  isActive ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              >
                <div className="h-full min-h-0 flex gap-4 p-4">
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

                  <div className="flex-1 min-w-0 overflow-hidden rounded-lg">
                    <VerticalFlow steps={lane.flowSteps} />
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
