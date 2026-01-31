"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  CpuChipIcon,
  BeakerIcon,
  GlobeAltIcon,
  BanknotesIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";

export default function VisionSection() {
  const t = useTranslations("VisionSection");

  const icons = [CpuChipIcon, BeakerIcon, GlobeAltIcon, BanknotesIcon];

  return (
    <section className="relative w-full overflow-hidden bg-dropdown py-24">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-1/3 h-[320px] w-[520px] rounded-full bg-blue-400/10 blur-[120px]" />
        <div className="absolute -right-32 top-1/2 h-[420px] w-[620px] -translate-y-1/2 rounded-full bg-indigo-400/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* LEFT — TEXT */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-sm uppercase tracking-widest text-main font-semibold">
              {t("subheading")}
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold text-primary leading-tight">
              {t("heading")}
            </h2>

            <p className="text-black/80 leading-relaxed">{t("paragraph1")}</p>
            <p className="text-black/70 leading-relaxed">{t("paragraph2")}</p>
            <p className="text-black/60 leading-relaxed">{t("paragraph3")}</p>

            <div className="pt-6">
              <p className="text-primary font-medium">{t("ceoName")}</p>
              <p className="text-black/50 text-sm">{t("ceoTitle")}</p>
            </div>
          </motion.div>

          {/* RIGHT — CIRCLE UI */}
          <motion.div
            className="relative hidden lg:flex items-center justify-center h-[420px]"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Rotating Circle */}
            <motion.div
              className="relative h-80 w-80 rounded-full "
              animate={{ rotate: 180 }}
              transition={{
                duration: 24,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {icons.map((Icon, i) => {
                const angle = (360 / icons.length) * i;
                const radius = 140;

                return (
                  <div
                    key={i}
                    className="absolute left-1/2 top-1/2"
                    style={{
                      transform: `
          translate(-50%, -50%)
          rotate(${angle}deg)
          translate(${radius}px)
          rotate(-${angle}deg)
        `,
                    }}
                  >
                    <div
                      className="h-12 w-12 rounded-full border-none
        flex items-center justify-center bg-main backdrop-blur-sm"
                    >
                      <Icon className="h-6 w-6 text-secondary" />
                    </div>
                  </div>
                );
              })}
            </motion.div>

            {/* Center Text */}
            <div className="absolute text-center">
              <div className="relative h-36 w-36 rounded-full overflow-hidden">
                {" "}
                <Image
                  src="/images/endless.svg"
                  alt="Endless Building"
                  fill
                  className="object-cover"
                  priority
                />{" "}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
