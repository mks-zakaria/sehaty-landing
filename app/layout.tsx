import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/env';
import { SiteFooter } from '@/components/SiteFooter';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Sehaty — trouvez et réservez votre médecin',
    template: '%s | Sehaty',
  },
  description:
    'Sehaty vous aide à trouver un médecin de confiance près de chez vous et à réserver votre rendez-vous en ligne, simplement.',
  metadataBase: new URL(SITE_URL),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="flex min-h-screen flex-col bg-white text-brand-dark">
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
