import trimPhp from 'trim-php';

const DEFAULT_CHAR_LENGTH = 155;
const DEFAULT_MORE = '&hellip;';

// Tags that separate words when they are removed, such as paragraphs and line breaks.
const SEPARATING_TAGS = /<\/?(address|article|aside|blockquote|br|dd|div|dl|dt|figcaption|figure|footer|h[1-6]|header|hr|li|main|nav|ol|p|pre|section|table|tbody|td|tfoot|th|thead|tr|ul)\b[^>]*>/gi;

/**
 * Cuts text at `length` characters, never in the middle of an HTML entity or an emoji.
 * @param text Text to cut.
 * @param length Number of characters to keep.
 * @returns The cut text.
 */
function cut(text: string, length: number): string {
  let part = text.substring(0, length);

  // don't end on the first half of a surrogate pair (emoji and other astral characters)
  if (/[\uD800-\uDBFF]$/.test(part)) {
    part = part.slice(0, -1);
  }

  // don't end inside an HTML entity such as &amp; or &#8230;
  const entityStart = part.lastIndexOf('&');
  if (entityStart !== -1 && /^&#?[a-z0-9]*$/i.test(part.substring(entityStart)) && text.indexOf(';', entityStart) > -1) {
    part = part.substring(0, entityStart);
  }

  return part;
}

/**
 * Trims text to a certain number of characters.
 * @param text The string that will be trimmed to certain number of characters.
 * @param charLength Number of characters. Default `155`.
 * @param breakWord Whether to break word. If `false` word doesn't break. Default `true`.
 * @param more What to append if `text` needs to be trimmed. Default `&hellip;`.
 * @returns Trimmed text.
 */
function trimCharacters(text: string, charLength?: number, breakWord?: boolean, more?: string): string {
  const sep = ' ';
  let limit = Math.floor(Number(charLength));

  text = text === null || text === undefined ? '' : String(text);

  if (!Number.isFinite(limit) || limit < 1) {
    limit = DEFAULT_CHAR_LENGTH;
  }

  if (typeof breakWord !== 'boolean') {
    breakWord = true;
  }

  if (typeof more !== 'string') {
    more = DEFAULT_MORE;
  }

  // strip script and style tags
  text = text.replace(/<(script|style)([\S\s]*?)>([\S\s]*?)<\/(script|style)>/ig, '');
  // keep a space where block tags and line breaks were, so words don't run together
  text = text.replace(SEPARATING_TAGS, ' ');
  // strip all the other HTML tags
  text = text.replace(/(<([^>]+)>)/ig, '');
  text = new trimPhp().trim(text).trim();
  text = text.replace(/\s+/g, sep);

  if (text.length > limit) {
    const lastSpace = text.lastIndexOf(sep, limit);

    if (breakWord || lastSpace < 1) {
      // a first word longer than the limit is cut, so the result still has text
      text = cut(text, limit);
    } else {
      text = text.substring(0, lastSpace);
    }

    text = text.trimEnd() + more;
  }

  return text;
}

module.exports = trimCharacters;
