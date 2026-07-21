import Link from 'next/link';

const LEGAL_LINKS = [
  { href: '/terms', label: 'Conditions d’utilisation' },
  { href: '/privacy', label: 'Politique de confidentialité' },
  { href: '/review-policy', label: 'Politique des avis' },
  { href: '/right-of-reply', label: 'Droit de réponse' },
];

/**
 * Global site footer shown on every landing page (mounted in the root layout).
 * Carries the brand line and the legal links so they are reachable from
 * anywhere on the site, including the standalone legal pages. Theme-aware to
 * match the 2026 redesign (light + dark).
 */
export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-slate-100 bg-white dark:border-ink-800 dark:bg-ink-950">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 py-10 text-center">
        <nav
          aria-label="Liens légaux"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm"
        >
          <Link
            href="/"
            className="font-medium text-slate-500 hover:text-brand dark:text-slate-400 dark:hover:text-white"
          >
            Accueil
          </Link>
          {LEGAL_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-medium text-slate-500 hover:text-brand dark:text-slate-400 dark:hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="text-sm text-slate-400 dark:text-slate-500">
          © {new Date().getFullYear()} Sehaty — votre santé, simplement.
        </p>
      </div>
    </footer>
  );
}
