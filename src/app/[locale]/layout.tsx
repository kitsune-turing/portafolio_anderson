import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { ThemeProvider } from 'next-themes';
import dynamic from 'next/dynamic';
import { routing } from '@/i18n/routing';
import { playfair, outfit, notoSC, pixelifySans } from '@/styles/fonts';
import '@/app/globals.css';

const InkCursor = dynamic(() => import('@/components/shared/InkCursor'), { ssr: false });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: 'Anderson Gomez Tobon — Software Engineer',
  description:
    'Transformando ideas complejas en soluciones tecnológicas elegantes',
  openGraph: {
    title: 'Anderson Gomez Tobon — Software Engineer',
    description:
      'Transformando ideas complejas en soluciones tecnológicas elegantes',
    type: 'website',
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const { locale } = params;

  if (!(routing.locales as readonly string[]).includes(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${playfair.variable} ${outfit.variable} ${notoSC.variable} ${pixelifySans.variable}`}
    >
      <body className="bg-parchment text-ink-primary antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" disableTransitionOnChange>
          <NextIntlClientProvider messages={messages}>
            <InkCursor />
            {children}
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
