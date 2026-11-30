import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "ar", label: "العربية" },
  { code: "ru", label: "Русский" },
  { code: "zh", label: "中文" },
];

export const routing = defineRouting({
  locales: LANGUAGES.map(({ code }) => code),
  defaultLocale: "en",
  localePrefix: "as-needed",
});

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
