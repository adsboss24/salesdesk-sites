/**
 * Article body helpers: remove anything executable before the HTML is injected,
 * and give every H2 an id so the article can show a table of contents.
 */

const DANGEROUS_BLOCK = /<(script|iframe|object|embed|style|form)\b[\s\S]*?<\/\1>/gi;
const DANGEROUS_VOID = /<(script|iframe|object|embed|link|meta|base)\b[^>]*\/?>/gi;
const EVENT_ATTR = /\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi;
const JS_URL = /\s(href|src)\s*=\s*("|')\s*javascript:[^"']*\2/gi;

export function sanitizeArticleHtml(html: string): string {
  if (!html) return '';
  return html
    .replace(DANGEROUS_BLOCK, '')
    .replace(DANGEROUS_VOID, '')
    .replace(EVENT_ATTR, '')
    .replace(JS_URL, ' $1="#"');
}

export interface TocItem {
  id: string;
  text: string;
}

export function buildTableOfContents(html: string): { html: string; items: TocItem[] } {
  const items: TocItem[] = [];
  let index = 0;

  const withIds = html.replace(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/gi, (match, attrs: string, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, '').trim();
    if (!text) return match;
    index += 1;
    const id = `section-${index}`;
    items.push({ id, text });
    const cleanedAttrs = attrs.replace(/\sid\s*=\s*("[^"]*"|'[^']*')/i, '');
    return `<h2${cleanedAttrs} id="${id}">${inner}</h2>`;
  });

  return { html: withIds, items };
}
