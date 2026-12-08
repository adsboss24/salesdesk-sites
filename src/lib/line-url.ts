export const SALESDESK_LINE_ID = '@fhu6688s';

/**
 * Builds a canonical LINE OA deep link that opens the chat window directly
 * with a URL-encoded prefilled message (safe for Facebook/TikTok WebViews & iOS).
 */
export function buildSalesDeskLineUrl(message?: string): string {
  if (!message) {
    return `https://line.me/R/oaMessage/${SALESDESK_LINE_ID}/`;
  }
  return `https://line.me/R/oaMessage/${SALESDESK_LINE_ID}/?${encodeURIComponent(message)}`;
}
