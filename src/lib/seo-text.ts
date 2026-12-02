/**
 * Title and description helpers for Thai SERPs.
 *
 * Google truncates a title at roughly 580px, which is about 60 Thai characters,
 * so the previous behaviour of appending "— {focusKeyword} | SalesDesk Sites" to
 * every headline pushed all of them past the cut.
 */

const BRAND_SUFFIX = ' | SalesDesk Sites';

function clampAtBoundary(input: string, max: number): string {
  const text = (input || '').trim().replace(/\s+/g, ' ');
  if (text.length <= max) return text;

  // Thai has no word spaces, so fall back to a hard cut and mark it with an ellipsis.
  const slice = text.slice(0, max - 1);
  const lastSpace = slice.lastIndexOf(' ');
  const cut = lastSpace > max * 0.6 ? slice.slice(0, lastSpace) : slice;
  return `${cut.trimEnd().replace(/[.,;:—–-]$/, '')}…`;
}

export function buildMetaTitle(title: string, max = 62): string {
  const clean = (title || '').trim();

  if (clean.length + BRAND_SUFFIX.length <= max) {
    return `${clean}${BRAND_SUFFIX}`;
  }
  return clampAtBoundary(clean, max);
}

export function buildMetaDescription(description: string, focusKeyword?: string, max = 155): string {
  let text = (description || '').trim().replace(/\s+/g, ' ');

  // Older rows were saved with the keyword glued to the front of the description.
  if (focusKeyword) {
    const prefix = `${focusKeyword}:`;
    const prefixAlt = `${focusKeyword} :`;
    if (text.toLowerCase().startsWith(prefix.toLowerCase())) {
      text = text.slice(prefix.length).trim();
    } else if (text.toLowerCase().startsWith(prefixAlt.toLowerCase())) {
      text = text.slice(prefixAlt.length).trim();
    }
  }

  return clampAtBoundary(text, max);
}

export function formatThaiDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('th-TH', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Bangkok',
  });
}
