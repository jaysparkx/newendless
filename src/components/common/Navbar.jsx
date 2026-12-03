"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import {
  ArrowRightIcon,
  Bars3Icon,
  ChevronDownIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Logo from "../../../public/images/Logo.svg";
import { SECTORS } from "../../lib/sectors";
import LanguageSwitcher, { LanguageLinks } from "./GlobeTraslation";

const trimSlash = (path) => (path.length > 1 ? path.replace(/\/$/, "") : path);

export default function Navbar() {
  const t = useTranslations("Nav");
  const menu = useTranslations("SectorMenu");
  const locale = useLocale();
  const pathname = trimSlash(usePathname());

  const [mobileOpen, setMobileOpen] = useState(false);
  const [sectorsOpen, setSectorsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSectorsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!sectorsOpen && !mobileOpen) return;
    const close = () => {
      setSectorsOpen(false);
      setMobileOpen(false);
    };
    const onPointer = (e) => !headerRef.current?.contains(e.target) && close();
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [sectorsOpen, mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const sectorHref = (route) => `/${locale}/${route}`;
  const onSectorPage = SECTORS.some(({ route }) => pathname === sectorHref(route));
  const solid = scrolled || sectorsOpen || mobileOpen;

  const pages = {
    home: { label: t("home"), href: `/${locale}` },
    company: { label: t("company"), href: `/${locale}/about` },
    partners: { label: t("partners"), href: `/${locale}/partners` },
  };

  const colorFor = (active) => (active ? "text-main" : "text-white hover:text-main");

  const pageLink = ({ label, href }, className) => (
    <Link
      href={href}
      onClick={() => {
        setMobileOpen(false);
        setSectorsOpen(false);
      }}
      aria-current={pathname === href ? "page" : undefined}
      className={`transition-colors ${colorFor(pathname === href)} ${className}`}
    >
      {label}
    </Link>
  );

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 z-[1000] w-full transition-colors duration-300 ${
        solid ? "bg-[#0d0d0d]" : "bg-transparent"
      }`}
    >
      <nav className="flex items-center justify-between px-4 py-5 sm:px-6 lg:px-8 xl:px-16">
        <Link href={`/${locale}`} className="shrink-0">
          <Image src={Logo} alt="Endless Building" width={160} height={60} className="w-auto" priority />
        </Link>

        <div className="hidden items-center gap-2 text-sm lg:flex xl:gap-4">
          {pageLink(pages.home, "px-4 py-2")}
          <button
            type="button"
            onClick={() => setSectorsOpen(!sectorsOpen)}
            aria-expanded={sectorsOpen}
            aria-controls="sector-menu"
            className={`flex items-center gap-2 px-4 py-2 transition-colors ${colorFor(
              sectorsOpen || onSectorPage
            )}`}
          >
            {t("services")}
            <ChevronDownIcon
              className={`h-4 w-4 transition-transform duration-200 ${sectorsOpen ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </button>
          {pageLink(pages.company, "px-4 py-2")}
          {pageLink(pages.partners, "px-4 py-2")}
        </div>

        <div className="hidden lg:block">
          <LanguageSwitcher onOpen={() => setSectorsOpen(false)} />
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label={menu(mobileOpen ? "closeMenu" : "openMenu")}
          className="grid h-10 w-10 place-content-center text-white lg:hidden"
        >
          {mobileOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
        </button>
      </nav>

      {sectorsOpen && (
        <div
          id="sector-menu"
          className="menu-in absolute inset-x-0 top-full hidden max-h-[calc(100vh-90px)] overflow-y-auto border-t border-white/10 bg-[#0d0d0d] shadow-2xl lg:block"
        >
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,3fr)] gap-10 px-8 py-10 xl:px-16">
            <div className="flex flex-col items-start">
              <h2 className="text-2xl font-medium text-white">{menu("heading")}</h2>
              <p className="mt-3 text-sm font-normal leading-relaxed text-white/60">{menu("intro")}</p>
              <Link
                href={`/${locale}/contact`}
                onClick={() => setSectorsOpen(false)}
                className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-main"
              >
                {menu("contact")}
                <ArrowRightIcon
                  className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <ul className="grid grid-cols-3 gap-x-4 gap-y-1">
              {SECTORS.map(({ route, Icon, sections }) => {
                const active = pathname === sectorHref(route);
                return (
                  <li key={route} className={sections ? "row-span-2" : undefined}>
                    <Link
                      href={sectorHref(route)}
                      onClick={() => setSectorsOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className="group flex items-start gap-4 rounded-xl p-3 transition-colors hover:bg-white/[0.06]"
                    >
                      <span
                        className={`grid h-10 w-10 shrink-0 place-content-center rounded-[10px] transition-colors group-hover:bg-main group-hover:text-black ${
                          active ? "bg-main text-black" : "bg-white/[0.08] text-main"
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[15px] font-medium text-white">
                          {menu(`items.${route}.name`)}
                        </span>
                        <span className="mt-0.5 block text-[13px] font-normal leading-snug text-white/55">
                          {menu(`items.${route}.description`)}
                        </span>
                      </span>
                    </Link>
                    {sections && (
                      <ul className="ms-[68px] mt-1 space-y-0.5 border-s border-white/10 ps-3">
                        {sections.map((id) => (
                          <li key={id}>
                            <Link
                              href={`${sectorHref(route)}#${id}`}
                              onClick={() => setSectorsOpen(false)}
                              className="block rounded-md py-1.5 text-[13px] font-normal text-white/70 transition-colors hover:text-main"
                            >
                              {menu(`sections.${id}`)}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}

      {mobileOpen && (
        <div className="menu-in absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto bg-[#0d0d0d] px-4 pb-24 sm:px-6 lg:hidden">
          <div className="flex flex-col divide-y divide-white/10 border-y border-white/10 text-lg">
            {pageLink(pages.home, "py-4")}
            <div>
              <button
                type="button"
                onClick={() => setSectorsOpen(!sectorsOpen)}
                aria-expanded={sectorsOpen}
                className={`flex w-full items-center justify-between py-4 text-start ${colorFor(onSectorPage)}`}
              >
                {t("services")}
                <ChevronDownIcon
                  className={`h-5 w-5 transition-transform ${sectorsOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
              {sectorsOpen && (
                <ul className="grid grid-cols-1 gap-1 pb-4 xsmall:grid-cols-2">
                  {SECTORS.map(({ route, Icon, sections }) => (
                    <li key={route} className={sections ? "xsmall:col-span-2" : undefined}>
                      <Link
                        href={sectorHref(route)}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center gap-3 py-2.5 text-base ${colorFor(
                          pathname === sectorHref(route)
                        )}`}
                      >
                        <Icon className="h-5 w-5 shrink-0 text-main" aria-hidden="true" />
                        {menu(`items.${route}.name`)}
                      </Link>
                      {sections && (
                        <ul className="mb-2 ms-2.5 space-y-1 border-s border-white/15 ps-5">
                          {sections.map((id) => (
                            <li key={id}>
                              <Link
                                href={`${sectorHref(route)}#${id}`}
                                onClick={() => setMobileOpen(false)}
                                className="block py-1.5 text-[15px] text-white/75"
                              >
                                {menu(`sections.${id}`)}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {pageLink(pages.company, "py-4")}
            {pageLink(pages.partners, "py-4")}
          </div>

          <h2 className="mt-8 px-3 text-sm font-normal text-white/60">{menu("language")}</h2>
          <LanguageLinks onSelect={() => setMobileOpen(false)} className="mt-2 grid grid-cols-2 gap-1" />
        </div>
      )}
    </header>
  );
}
