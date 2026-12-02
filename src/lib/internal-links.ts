/**
 * Contextual internal links for article bodies.
 *
 * Several articles shipped with no <a> at all, so Google saw orphan pages.
 * Instead of hand-editing every article, link the first natural mention of a
 * known term to the article or section that covers it.
 *
 * Rules:
 *  - only the first occurrence of each term, at most `max` links per article
 *  - only inside <p> / <li> blocks, never inside an existing link or a heading
 *  - a term may be split by inline markup (<strong>…) and is still matched
 *  - never link an article to itself
 */

type Rule = { term: string; href: string };

const RULES: Rule[] = [
  { term: 'Core Web Vitals', href: '/blog/google-pagespeed-100-sales-conversion-secrets' },
  { term: 'Quality Score', href: '/blog/google-ads-quality-score-conversion-rate' },
  { term: 'Conversions API', href: '/blog/how-to-setup-conversion-tracking-meta-capi' },
  { term: 'CAPI', href: '/blog/how-to-setup-conversion-tracking-meta-capi' },
  { term: '16:9', href: '/blog/mobile-first-salepage-design-psychology' },
  { term: 'Technical SEO', href: '/blog/outrank-competitors-google-first-page-ai-seo' },
  { term: 'Third-party Cookies', href: '/blog/how-to-setup-conversion-tracking-meta-capi' },
  { term: 'Conversion Tracking', href: '/blog/how-to-setup-conversion-tracking-meta-capi' },
  { term: 'Google Ads', href: '/blog/google-ads-quality-score-conversion-rate' },
  { term: 'ยิงแอด', href: '/blog/why-salepage-converts-better-than-chat' },
  { term: 'แพ็กเกจ', href: '/#pricing' },
  { term: 'เซลเพจ', href: '/#pricing' },
];

const BLOCK_PATTERN = /<(p|li)\b[^>]*>[\s\S]*?<\/\1>/g;

/** Map a plain-text offset back to the matching index in the HTML string. */
function buildPlainMap(html: string): { plain: string; map: number[] } {
  let plain = '';
  const map: number[] = [];
  const tagPattern = /<[^>]+>/g;
  let cursor = 0;
  let match: RegExpExecArray | null;

  const pushRange = (from: number, to: number) => {
    for (let i = from; i < to; i += 1) {
      plain += html[i];
      map.push(i);
    }
  };

  while ((match = tagPattern.exec(html))) {
    pushRange(cursor, match.index);
    cursor = match.index + match[0].length;
  }
  pushRange(cursor, html.length);

  return { plain, map };
}

/** Tags inside the slice must be balanced, or wrapping it would break nesting. */
function isBalanced(slice: string): boolean {
  const opens = (slice.match(/<[^/!][^>]*>/g) || []).length;
  const closes = (slice.match(/<\/[^>]+>/g) || []).length;
  return opens === closes;
}

function wrapTerm(html: string, rule: Rule): string | null {
  const { plain, map } = buildPlainMap(html);
  const at = plain.indexOf(rule.term);
  if (at === -1) return null;

  const startHtml = map[at];
  const endHtml = map[at + rule.term.length - 1] + 1;
  const slice = html.slice(startHtml, endHtml);
  if (!isBalanced(slice)) return null;

  return `${html.slice(0, startHtml)}<a href="${rule.href}">${slice}</a>${html.slice(endHtml)}`;
}

export function addInternalLinks(html: string, currentSlug: string, max = 3): string {
  if (!html) return html;

  const rules = RULES.filter((rule) => {
    const target = rule.href.startsWith('/blog/') ? rule.href.replace('/blog/', '') : null;
    return target !== currentSlug;
  });

  const used = new Set<string>();
  let count = 0;

  return html.replace(BLOCK_PATTERN, (block) => {
    if (count >= max) return block;
    if (block.includes('<a ')) return block;

    let result = block;
    for (const rule of rules) {
      if (count >= max) break;
      if (used.has(rule.href)) continue;
      const wrapped = wrapTerm(result, rule);
      if (!wrapped) continue;
      result = wrapped;
      used.add(rule.href);
      count += 1;
      break;
    }
    return result;
  });
}

/** Evergreen articles used when an article's own copy mentions no linkable term. */
const FALLBACK_READS: Rule[] = [
  { term: 'ทำไมเซลเพจปิดการขายได้ดีกว่าการยิงแอดเข้าแชต', href: '/blog/why-salepage-converts-better-than-chat' },
  { term: 'ทำไมเว็บเร็วจึงจ่ายค่าแอดถูกกว่า (Core Web Vitals)', href: '/blog/google-pagespeed-100-sales-conversion-secrets' },
  { term: 'คู่มือติดตั้ง Meta CAPI + Pixel', href: '/blog/how-to-setup-conversion-tracking-meta-capi' },
];

/**
 * Guarantees at least two in-body internal links. An article whose copy happens to
 * contain none of the tracked terms would otherwise stay an orphan inside its own text.
 */
export function ensureInternalLinks(html: string, currentSlug: string, max = 3): string {
  const linked = addInternalLinks(html, currentSlug, max);
  const count = (linked.match(/<a /g) || []).length;
  if (count >= 2) return linked;

  const picks = FALLBACK_READS.filter((rule) => rule.href !== `/blog/${currentSlug}`).slice(0, 2);
  const list = picks.map((rule) => `<a href="${rule.href}">${rule.term}</a>`).join(' และ ');

  return `${linked}<p>อ่านต่อ: ${list}</p>`;
}
