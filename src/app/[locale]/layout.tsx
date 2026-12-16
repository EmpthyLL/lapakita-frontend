import { Providers } from "@/components/providers/provider";
import { Locale } from "@/i18n/request";
import { routing } from "@/i18n/routing";
import "@/style/globals.css";
import type { Metadata } from "next";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Lapakita — Find Stalls, Run Your POS, Scale Your Business",
  description:
    "Lapakita connects ventures, stall owners, and suppliers on one platform with footfall analytics and built-in POS.",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        <svg
          aria-hidden="true"
          className="pointer-events-none fixed h-0 w-0 overflow-hidden"
          focusable="false"
        >
          <defs>
            <linearGradient id="text-gradient-brand-stroke">
              <stop offset="0%" stopColor="var(--venture)" />
              <stop offset="55%" stopColor="var(--supplier)" />
              <stop offset="100%" stopColor="var(--owner)" />
            </linearGradient>
          </defs>
        </svg>
        <Providers locale={locale} messages={messages}>
          {children}
        </Providers>
      </body>
    </html>
  );
}
