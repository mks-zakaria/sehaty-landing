import Link from 'next/link';

const LEGAL_LINKS = [
  { href: '/terms', label: 'Conditions d’utilisation' },
  { href: '/privacy', label: 'Politique de confidentialité' },
  { href: '/review-policy', label: 'Politique des avis' },
  { href: '/right-of-reply', label: 'Droit de réponse' },
];

/**
 * Global site footer shown on every landing page (mounted in the root layout).
 * Carries the legal links so they are reachable from anywhere on the site.
 */
export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-slate-100 bg-white">
      <div className="mx-auto max-w-5xl px-6 py-10">
        <nav
          aria-label="Liens légaux"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm"
        >
          <Link
            href="/"
            className="font-medium text-slate-500 hover:text-brand-dark"
          >
            Accueil
          </Link>
          {LEGAL_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-medium text-slate-500 hover:text-brand-dark"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="mt-6 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} Sehaty — votre santé, simplement.
        </p>
      </div>
    </footer>
  );
}
