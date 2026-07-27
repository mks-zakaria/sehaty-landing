import { revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import { DOCTORS_TAG, doctorTag } from '@/lib/doctors';

/**
 * On-demand cache invalidation, called by the API when a doctor's profile
 * changes.
 *
 * Without this, an edit would take up to an hour to appear (the ISR window).
 * That is fine for a bio, and not fine while a founder is sitting at a doctor's
 * desk correcting their phone number and wants to show them the live page.
 *
 * Auth is a shared secret in `REVALIDATE_SECRET`. If it is unset the route
 * refuses every request rather than defaulting to open — an unauthenticated
 * revalidate endpoint lets anyone force-purge the whole cache on demand.
 */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json(
      { revalidated: false, error: 'revalidation not configured' },
      { status: 503 },
    );
  }

  // Constant-ish comparison via a header rather than a query string, so the
  // secret does not end up in access logs or the Referer of a later request.
  if (request.headers.get('x-revalidate-secret') !== secret) {
    return NextResponse.json({ revalidated: false }, { status: 401 });
  }

  let slug: unknown;
  try {
    ({ slug } = await request.json());
  } catch {
    return NextResponse.json(
      { revalidated: false, error: 'invalid JSON body' },
      { status: 400 },
    );
  }

  // Listings change whenever any doctor does, so they are always invalidated;
  // a slug additionally refreshes that one doctor's page.
  const tags = [DOCTORS_TAG];
  if (typeof slug === 'string' && slug.trim()) {
    tags.push(doctorTag(slug.trim()));
  }
  for (const tag of tags) revalidateTag(tag);

  return NextResponse.json({ revalidated: true, tags });
}
