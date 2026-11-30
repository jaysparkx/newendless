import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { NextResponse } from "next/server";

const intlMiddleware = createMiddleware(routing);
const COOKIE_NAME = "NEXT_LOCALE";

function localeFrom(pathname) {
  const first = pathname.split("/")[1];
  return routing.locales.includes(first) ? first : null;
}

function hasLocalePrefix(pathname) {
  return Boolean(localeFrom(pathname));
}

export default function middleware(request) {
  const { pathname } = request.nextUrl;

  // Detect locale from URL
  const localeFromPath = localeFrom(pathname);

  // If URL already contains a locale, run next-intl and persist the choice
  if (localeFromPath) {
    const response = intlMiddleware(request);

    // Save locale in cookie so future visits remember it
    response.cookies.set(COOKIE_NAME, localeFromPath, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365, // 1 year
    });

    return response;
  }

  // If URL has no locale, redirect to the saved locale (or default)
  const savedLocale = request.cookies.get(COOKIE_NAME)?.value;
  const fallbackLocale = routing.defaultLocale || "en";
  const localeToUse = savedLocale || fallbackLocale;

  // Avoid redirect loops for edge cases
  if (!hasLocalePrefix(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = `/${localeToUse}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
  }

  return intlMiddleware(request);
}

export const config = {
  // Run middleware on ALL pages (except next internals and files)
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
