'use client';

import Link from 'next/link';
import { sendArticleEvent } from './ArticleBeacon';

/**
 * A validating doctor's name, and the click that follows it to their page.
 *
 * This one link is the entire consideration offered to a doctor for signing an
 * article, so it is the one interaction worth measuring: "your name on that
 * article sent forty people to your page" is a sentence that sells the next
 * validation, and it cannot be said without counting.
 *
 * A client component only because of that beacon — the name and the link render
 * identically without JavaScript, and the link works whether or not the beacon
 * fires.
 */
export function DoctorByline({
  articleSlug,
  apiUrl,
  doctorSlug,
  doctorId,
  name,
}: {
  articleSlug: string;
  apiUrl: string;
  doctorSlug: string;
  doctorId: number;
  name: string;
}) {
  return (
    <Link
      href={`/dr/${doctorSlug}`}
      onClick={() =>
        sendArticleEvent(apiUrl, articleSlug, 'DOCTOR_CLICK', { doctor_id: doctorId })
      }
      className="font-semibold text-brand hover:underline dark:text-brand-light"
    >
      {name}
    </Link>
  );
}
