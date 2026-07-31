import { getLayoutKey } from '@/lib/layouts';
import { ClassicDesign } from './ClassicDesign';
import { CliniqueDesign } from './CliniqueDesign';
import { CompactDesign } from './CompactDesign';
import { EditorialDesign } from './EditorialDesign';
import type { DoctorPageProps } from './shared';

/**
 * Build the page in the design staff chose for this doctor.
 *
 * One switch, and it is exhaustive on `LayoutKey` — a fifth design is a file and
 * a case here, with the key list in `lib/layouts` as the single source of truth
 * for what the admin console may offer. An unknown or retired key resolves to
 * `classic` in `getLayoutKey` rather than throwing: these pages are printed QR
 * targets, so the worst outcome of a stale key must be a plainer page, never a
 * broken one.
 */
export function DoctorPageDesign({ layout, ...props }: DoctorPageProps & { layout: string }) {
  switch (getLayoutKey(layout)) {
    case 'editorial':
      return <EditorialDesign {...props} />;
    case 'compact':
      return <CompactDesign {...props} />;
    case 'clinique':
      return <CliniqueDesign {...props} />;
    case 'classic':
      return <ClassicDesign {...props} />;
  }
}

export type { DoctorPageProps };
