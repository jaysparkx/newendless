import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";

// Sends a page only the text its client components use, not the whole language file.
export default async function PageMessages({ params, namespaces, children }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const all = await getMessages({ locale });
  const messages = Object.fromEntries(
    ["Common", ...namespaces].map((name) => [name, all[name]])
  );

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
}
