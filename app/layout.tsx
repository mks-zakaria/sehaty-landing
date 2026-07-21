import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { SITE_URL } from '@/lib/env';
import { SiteFooter } from '@/components/SiteFooter';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    default: 'Sehaty — trouvez et réservez votre médecin',
    template: '%s | Sehaty',
  },
  description:
    'Sehaty vous aide à trouver un médecin de confiance près de chez vous et à réserver votre rendez-vous en ligne, simplement.',
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: 'website',
    siteName: 'Sehaty',
    locale: 'fr_MA',
    title: 'Sehaty — trouvez et réservez votre médecin',
    description:
      'Trouvez un médecin de confiance près de chez vous au Maroc et réservez votre rendez-vous en ligne en quelques secondes.',
    url: '/',
  },
  twitter: {
    card: 'summary',
    title: 'Sehaty — trouvez et réservez votre médecin',
    description:
      'Trouvez un médecin de confiance près de chez vous au Maroc et réservez votre rendez-vous en ligne.',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0b1624' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="flex min-h-screen flex-col bg-white font-sans text-brand-dark antialiased dark:bg-ink-950 dark:text-slate-100">
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
