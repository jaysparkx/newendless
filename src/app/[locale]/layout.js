import Navbar from "../../components/common/Navbar.jsx";
import Footer from "../../components/common/Footer.jsx";
import "../globals.css";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "../../i18n/routing";
import { FaWhatsapp } from "react-icons/fa";

export const metadata = {
  title: "Endless Building | Driving Growth and Excellence Across Sectors",
  description:
    "Endless Building delivers tailored expertise and cutting-edge technology across multiple industries — driving sustainable growth and excellence.",
  keywords: [
    "Endless Building",
    "construction",
    "technology",
    "innovation",
    "multi-sector solutions",
    "engineering",
    "infrastructure",
     "jay spark",
  ],
  authors: [{ name: "Endless Building" }],
  openGraph: {
    title: "Endless Building | Driving Growth and Excellence Across Sectors",
    description:
      "Discover Endless Building — leading innovation and excellence across construction, technology, and infrastructure sectors.",
    siteName: "Endless Building",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Endless Building | Driving Growth and Excellence",
    description:
      "Multi-language website showcasing Endless Building’s innovation and sector expertise.",
    creator: "@EndlessBuilding",
  },
};

export default async function RootLayout({ children, params }) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = (await import(`../../../messages/${locale}.json`)).default;

  const phoneNumber = "+96598577445"; // ← غيري الرقم هنا
  const message = "Hello! I'm interested in your services.";
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body>
        <NextIntlClientProvider messages={messages} locale={locale}>
          <Navbar />
          {children}
          <Footer />

          {/* 🔥 زر الواتساب الثابت */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition transform hover:scale-110"
            aria-label="Chat on WhatsApp"
          >
            <FaWhatsapp size={28} />
          </a>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
