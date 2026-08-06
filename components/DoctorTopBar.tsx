import Link from 'next/link';

/**
 * The slim Snaptle bar above every doctor page.
 *
 * Deliberately identical across all four designs. Someone who has just scanned a
 * QR code in a waiting room needs one thing answered first — *did I land
 * somewhere real* — and the answer must not depend on which design the cabinet
 * happens to be on.
 */
export function DoctorTopBar({ officialPage }: { officialPage: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-brand-dark/5 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-ink-950/70">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5 sm:px-6">
        <Link href="/" className="flex items-center gap-2" aria-label="Snaptle — accueil">
          <svg aria-hidden viewBox="0 0 32 32" fill="none" className="h-7 w-7">
            <rect width="32" height="32" rx="9" fill="#2b73b3" />
            <path
              d="M16 23.5c-.3 0-.6-.1-.8-.3-2.5-2.1-6.7-6-6.7-9.4 0-2.3 1.8-4.1 4-4.1 1.4 0 2.6.7 3.5 1.9.9-1.2 2.1-1.9 3.5-1.9 2.2 0 4 1.8 4 4.1 0 3.4-4.2 7.3-6.7 9.4-.2.2-.5.3-.8.3Z"
              fill="#ffffff"
            />
            <path
              d="M15.1 13h1.8v2.1H19v1.8h-2.1V19h-1.8v-2.1H13v-1.8h2.1V13Z"
              fill="#34b3a0"
            />
          </svg>
          <span className="font-bold tracking-tight text-brand-dark dark:text-white">
            Snaptle
          </span>
        </Link>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-mint/30 bg-brand-mint/10 px-3 py-1 text-xs font-semibold text-brand-mint-deep dark:border-brand-mint/25 dark:bg-brand-mint/15 dark:text-brand-mint">
          <svg aria-hidden viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
            <path
              fillRule="evenodd"
              d="M10 1.9 3.8 4.1v4.4c0 4 2.6 7.2 6.2 8.8 3.6-1.6 6.2-4.8 6.2-8.8V4.1L10 1.9Zm3.2 5.5a.9.9 0 0 0-1.3-1.2l-2.8 3-1-1a.9.9 0 1 0-1.3 1.2l1.7 1.7a.9.9 0 0 0 1.3 0l3.4-3.7Z"
              clipRule="evenodd"
            />
          </svg>
          {officialPage}
        </span>
      </div>
    </header>
  );
}
