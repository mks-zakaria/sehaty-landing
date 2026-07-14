import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Sehaty — trouvez et réservez votre médecin',
    template: '%s | Sehaty',
  },
  description:
    'Sehaty vous aide à trouver un médecin de confiance près de chez vous et à réserver votre rendez-vous en ligne, simplement.',
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? 'https://app.sehaty.ma',
  ),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-white text-brand-dark">{children}</body>
    </html>
  );
}
