import { Fragment } from 'react';
import type { Inline } from '@/lib/markdown';
import { parseMarkdown } from '@/lib/markdown';

/**
 * An article body, rendered from its small markdown subset.
 *
 * The heading levels matter beyond looks: each `##` is a question the article
 * answers, and a real `<h2>` is what lets a search engine lift that section out
 * as the answer to it. Rendered as elements, never as HTML — see `lib/markdown`.
 */

function Spans({ spans }: { spans: Inline[] }) {
  return (
    <>
      {spans.map((span, i) => (
        <Fragment key={i}>
          {span.bold ? <strong className="font-semibold">{span.text}</strong> : span.text}
        </Fragment>
      ))}
    </>
  );
}

export function ArticleBody({ body }: { body: string }) {
  const blocks = parseMarkdown(body);

  return (
    <div className="mt-8">
      {blocks.map((block, i) => {
        if (block.kind === 'heading') {
          return (
            <h2
              key={i}
              className="mt-8 text-lg font-semibold tracking-tight text-brand-dark first:mt-0 dark:text-white"
            >
              <Spans spans={block.spans} />
            </h2>
          );
        }
        if (block.kind === 'list') {
          return (
            <ul key={i} className="mt-3 space-y-2 ps-5">
              {block.items.map((item, j) => (
                <li
                  key={j}
                  className="list-disc leading-relaxed text-slate-700 dark:text-slate-200"
                >
                  <Spans spans={item} />
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i} className="mt-3 leading-relaxed text-slate-700 dark:text-slate-200">
            <Spans spans={block.spans} />
          </p>
        );
      })}
    </div>
  );
}
