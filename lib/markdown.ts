/**
 * The small slice of markdown an article body is allowed to use.
 *
 * Articles are written to a fixed shape — a direct answer, `## ` subheadings
 * phrased as questions, short paragraphs, the occasional list — because that is
 * the shape a search engine lifts an answer out of. Rendering it as plain text
 * would print "## Quand consulter un médecin" at the reader.
 *
 * Parsed into blocks rather than converted to HTML, and rendered as React
 * elements. No HTML passes through at any point: article bodies are machine
 * written and doctor edited, and a pipeline that renders raw HTML from either is
 * an injection waiting for the first person who pastes something odd into a
 * validation note.
 *
 * Deliberately tiny — headings, paragraphs, lists, bold. Anything else is left
 * as literal text, which is visible and fixable, rather than silently dropped.
 */

export type Inline = { text: string; bold: boolean };

export type Block =
  | { kind: 'heading'; spans: Inline[] }
  | { kind: 'paragraph'; spans: Inline[] }
  | { kind: 'list'; items: Inline[][] };

/** Split `a **b** c` into runs. An unclosed `**` stays literal. */
export function inlines(text: string): Inline[] {
  const parts = text.split('**');
  // Even number of markers means every one was closed; otherwise treat the text
  // as plain rather than guessing where the author meant to stop.
  if (parts.length % 2 === 0) return [{ text, bold: false }];
  return parts
    .map((part, i) => ({ text: part, bold: i % 2 === 1 }))
    .filter((span) => span.text.length > 0);
}

export function parseMarkdown(body: string): Block[] {
  const blocks: Block[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push({ kind: 'paragraph', spans: inlines(paragraph.join(' ')) });
      paragraph = [];
    }
  };
  const flushList = () => {
    if (list.length) {
      blocks.push({ kind: 'list', items: list.map(inlines) });
      list = [];
    }
  };

  for (const raw of body.split('\n')) {
    const line = raw.trim();

    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }
    if (line.startsWith('## ')) {
      flushParagraph();
      flushList();
      blocks.push({ kind: 'heading', spans: inlines(line.slice(3).trim()) });
      continue;
    }
    if (line.startsWith('- ')) {
      flushParagraph();
      list.push(line.slice(2).trim());
      continue;
    }
    flushList();
    paragraph.push(line);
  }

  flushParagraph();
  flushList();
  return blocks;
}

/**
 * The article's subheadings, in order — the questions it answers.
 *
 * Used for the FAQ structured data and for anything that needs the outline
 * without re-parsing the body.
 */
export function headings(body: string): string[] {
  return parseMarkdown(body)
    .filter((block): block is Extract<Block, { kind: 'heading' }> => block.kind === 'heading')
    .map((block) => block.spans.map((span) => span.text).join(''));
}

/**
 * The question-and-answer pairs an article ends with.
 *
 * Detected by shape rather than by heading text, so it works in French and in
 * Arabic without either being hardcoded: a paragraph that opens with a bold run
 * and continues with plain text is a question and its answer. Nothing else in
 * these articles is written that way.
 *
 * Used to publish the pairs as structured data. A "Questions fréquentes"
 * section a crawler cannot recognise is a section that only helps the readers
 * who already found the page.
 */
export function faqPairs(body: string): Array<{ question: string; answer: string }> {
  const pairs: Array<{ question: string; answer: string }> = [];
  for (const block of parseMarkdown(body)) {
    if (block.kind !== 'paragraph') continue;
    const [first, ...rest] = block.spans;
    if (!first?.bold) continue;
    const question = first.text.trim();
    const answer = rest
      .map((span) => span.text)
      .join('')
      .trim();
    // Both halves have to be there: a bold lead-in with nothing after it is
    // emphasis, not a question.
    if (question && answer) pairs.push({ question, answer });
  }
  return pairs;
}
