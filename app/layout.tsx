import type { Metadata, Viewport } from 'next';
import { Inter, Cairo } from 'next/font/google';
import { SITE_URL } from '@/lib/env';
import { SiteFooter } from '@/components/SiteFooter';
import { dir } from '@/lib/i18n';
import { getLocale } from '@/lib/locale.server';
import { getDictionary } from '@/lib/dictionaries';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

// Arabic-capable face for the ar / ary (Darija) locales; also carries latin so
// mixed strings (e.g. "MAD", brand names) stay consistent.
const cairo = Cairo({
  subsets: ['latin', 'arabic'],
  display: 'swap',
  variable: '--font-cairo',
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const title = `Snaptle — ${dict.hero.titleLead} ${dict.hero.titleHighlight}`;
  // en is `en_US` rather than `en_MA`: the English pages exist for readers
  // outside Morocco, and en_MA would tell a crawler the opposite.
  const ogLocale = { fr: 'fr_MA', en: 'en_US', ar: 'ar_MA', ary: 'ar_MA' }[locale];
  return {
    title: { default: title, template: '%s | Snaptle' },
    description: dict.hero.subtitle,
    metadataBase: new URL(SITE_URL),
    openGraph: {
      type: 'website',
      siteName: 'Snaptle',
      locale: ogLocale,
      title,
      description: dict.hero.subtitle,
      url: '/',
    },
    // `summary` renders a thumbnail beside the text; the share cards this site
    // now generates are 1200x630 and only pay off in the large format.
    twitter: { card: 'summary_large_image', title, description: dict.hero.subtitle },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0b1624' },
  ],
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  return (
    <html
      lang={locale}
      dir={dir(locale)}
      className={`${inter.variable} ${cairo.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-white font-sans text-brand-dark antialiased dark:bg-ink-950 dark:text-slate-100">
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
