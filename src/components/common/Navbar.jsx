"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Logo from "../../../public/images/Logo.svg";
import Translation from "../../components/common/GlobeTraslation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline";
import { useTranslations, useLocale } from "next-intl";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500 && window.innerWidth >= 1024) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // -----------------------------
  // 🔥 dropdownLinks with URL
  // -----------------------------
  const dropdownLinks = [
    { name: "Oil & Gas", href: `/${locale}/oil` },
    { name: "Technology", href: `/${locale}/services/technology` },
    { name: "Finance", href: `/${locale}/services/finance` },
    { name: "Electricity & Energy", href: `/${locale}/services/electricity-energy` },
    { name: "Education & Training", href: `/${locale}/services/education-training` },
    { name: "Telecommunications", href: `/${locale}/services/telecommunications` },
    { name: "Agriculture & Food Processing", href: `/${locale}/services/agriculture-food` },
    { name: "Water Resources & Infrastructure", href: `/${locale}/services/water-infrastructure` },
    { name: "Civil Construction & Infrastructure", href: `/${locale}/services/civil-infrastructure` },
    { name: "Real Estate & Urban Development", href: `/${locale}/services/real-estate` },
    { name: "Industrial Manufacturing & Logistics", href: `/${locale}/services/industrial-logistics` },
    { name: "Healthcare & Medical Infrastructure", href: `/${locale}/services/healthcare` }
  ];

  const rows = [];
  for (let i = 0; i < dropdownLinks.length; i += 3) {
    rows.push(dropdownLinks.slice(i, i + 3));
  }

  const navLinks = [
    { name: t("home"), href: `/${locale}` },
    { name: t("services"), href: "#", dropdown: true },
    { name: t("company"), href: `/${locale}/about` },
    { name: t("partners"), href: `/${locale}/partners` },
  ];

  // Active link logic
  const isActiveLink = (href) => {
    const currentPath =
      pathname.endsWith("/") && pathname !== "/" ? pathname.slice(0, -1) : pathname;
    const linkPath =
      href.endsWith("/") && href !== "/" ? href.slice(0, -1) : href;

    if (linkPath === `/${locale}`) return currentPath === linkPath;

    return currentPath === linkPath || currentPath.startsWith(linkPath + "/");
  };

  // Animation variants
  const mobileMenuVariants = {
    hidden: { x: "100%", opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.4, ease: "easeInOut", staggerChildren: 0.1 },
    },
    exit: { x: "100%", opacity: 0, transition: { duration: 0.4 } },
  };

  const navItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  const dropdownContainerVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.25 } },
  };

  const mobileDropdownContainerVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: {
      opacity: 1,
      height: "auto",
      transition: { duration: 0.4, staggerChildren: 0.07 },
    },
    exit: { opacity: 0, height: 0, transition: { duration: 0.4 } },
  };

  const dropdownItemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
  };

  return (
    <header
      className={`fixed top-0 w-full z-[1000] transition-all duration-500 ${
        scrolled ? "bg-black/90" : "bg-transparent"
      }`}
    >
      <nav className="relative w-full flex max-w-full py-5">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:px-16 flex items-center justify-between text-white relative">
          
          {/* Logo */}
          <a href="/" className="flex-shrink-0">
            <Image src={Logo} alt="Logo" width={160} height={60} className="w-auto" />
          </a>

          {/* Desktop Navbar */}
          <div className="hidden lg:flex items-center gap-4 text-sm">
            {navLinks.map((link, i) => (
              <div key={i} className="relative group">
                {link.dropdown ? (
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className={`flex items-center gap-2 px-5 py-2 rounded-lg transition ${
                      isActiveLink(link.href) ? "text-main" : "text-white"
                    }`}
                  >
                    {link.name}
                    <ChevronDownIcon className="w-4 h-4 group-hover:rotate-180 transition" />
                  </button>
                ) : (
                  <a
                    href={link.href}
                    className={`px-5 py-2 rounded-lg transition ${
                      isActiveLink(link.href) ? "text-main" : "text-white"
                    }`}
                  >
                    {link.name}
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Language switch */}
          <div className="hidden lg:flex items-center">
            <Translation />
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-secondary hover:text-main w-10 h-10 grid place-content-center"
          >
            {menuOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
          </button>
        </div>

        {/* Desktop Dropdown */}
        <AnimatePresence>
          {dropdownOpen && (
            <motion.div
              variants={dropdownContainerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="absolute top-full left-5 right-5 bg-white/90 shadow-lg rounded-lg border border-gray-100 p-6 hidden lg:block"
            >
              <div className="grid gap-4">
                {rows.map((row, rowIndex) => (
                  <div key={rowIndex} className="grid grid-cols-3 gap-4">
                    {row.map((link, i) => (
                      <a
                        key={i}
                        href={link.href}
                        className="p-4 hover:bg-gray-100 rounded transition text-gray-900"
                      >
                        {link.name}
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="lg:hidden fixed top-0 right-0 w-[80vw] h-full bg-secondary z-50 pt-20 px-6 overflow-y-auto"
            >
              <button
                onClick={() => setMenuOpen(false)}
                className="absolute top-4 right-4 p-2"
              >
                <XMarkIcon className="w-6 h-6 text-main" />
              </button>

              {navLinks.map((link, i) => (
                <motion.div key={i} variants={navItemVariants}>
                  {link.dropdown ? (
                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                        className="flex justify-between items-center text-lg font-medium"
                      >
                        {link.name}
                        <ChevronDownIcon
                          className={`w-5 h-5 transition ${
                            dropdownOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {dropdownOpen && (
                          <motion.div
                            variants={mobileDropdownContainerVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="flex flex-col gap-1 pl-4"
                          >
                            {dropdownLinks.map((dLink, idx) => (
                              <motion.a
                                key={idx}
                                href={dLink.href}
                                variants={dropdownItemVariants}
                                className="text-base hover:text-main transition"
                              >
                                {dLink.name}
                              </motion.a>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <a
                      href={link.href}
                      className={`text-lg hover:text-main transition ${
                        isActiveLink(link.href) ? "text-main" : "text-white"
                      }`}
                    >
                      {link.name}
                    </a>
                  )}

                  <div className="w-full h-px bg-white/20 my-3" />
                </motion.div>
              ))}

              <Translation />
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
