/**
 * Who writes the platform-authored articles.
 *
 * `sehaty-db/articles.py` describes two shapes: a doctor answers a question
 * (`author_id` is them, the byline *is* the citation), or the platform writes
 * from the medical literature and doctors then validate it (`author_id` NULL,
 * `sources` carries the works).
 *
 * The second shape had no visible writer at all. That is worse than it sounds
 * on health pages — an article about someone's body with no named person behind
 * it reads as machine output, to a reader and to a crawler, whatever its
 * citations say. So platform-written articles carry a named editor.
 *
 * **He is deliberately not a `Physician`.** Typing a non-clinician as one to
 * borrow the authority would be a false credential claim on medical content,
 * which is the specific thing health-content guidelines exist to catch. The
 * split is the standard one: a named writer is accountable for the prose, and
 * `reviewedBy` carries the doctors accountable for the medicine. The writer
 * never substitutes for the reviewer.
 */
export const EDITOR = {
  name: 'Zakaria Makhkhas',
  /** Not `/dr/…` — that namespace is for physicians, and he is not one. */
  url: '/editorial',
} as const;
