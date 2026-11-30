"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { CheckIcon, GlobeAltIcon } from "@heroicons/react/24/outline";
import { LANGUAGES } from "../../i18n/routing";

export function LanguageLinks({ onSelect, className = "", itemClassName = "" }) {
  const locale = useLocale();
  const pathname = usePathname();

  const hrefFor = (code) => {
    const segments = pathname.split("/");
    segments[1] = code;
    return segments.join("/");
  };

  const select = (code) => {
    document.cookie = `NEXT_LOCALE=${code}; path=/; max-age=31536000`;
    onSelect?.();
  };

  return (
    <ul className={className}>
      {LANGUAGES.map(({ code, label }) => (
        <li key={code}>
          <Link
            href={hrefFor(code)}
            hrefLang={code}
            lang={code}
            prefetch={false}
            onClick={() => select(code)}
            aria-current={code === locale ? "true" : undefined}
            className={`flex items-center justify-between gap-4 rounded-[10px] px-3 py-2.5 transition-colors hover:bg-white/10 ${
              code === locale ? "text-main" : "text-white"
            } ${itemClassName}`}
          >
            {label}
            {code === locale && <CheckIcon className="h-4 w-4" aria-hidden="true" />}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function LanguageSwitcher({ onOpen }) {
  const t = useTranslations("SectorMenu");
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => {
          if (!open) onOpen?.();
          setOpen(!open);
        }}
        aria-expanded={open}
        aria-label={t("language")}
        className="grid h-10 w-10 place-content-center rounded-full text-white transition-colors hover:text-main"
      >
        <GlobeAltIcon className="h-6 w-6" />
      </button>

      {open && (
        <div className="absolute end-0 top-full mt-3 w-48 rounded-xl border border-white/10 bg-[#0d0d0d] p-2 text-sm shadow-2xl">
          <LanguageLinks onSelect={() => setOpen(false)} />
        </div>
      )}
    </div>
  );
}
