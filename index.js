"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const trim_php_1 = __importDefault(require("trim-php"));
const DEFAULT_CHAR_LENGTH = 155;
const DEFAULT_MORE = '&hellip;';
const SEPARATING_TAGS = /<\/?(address|article|aside|blockquote|br|dd|div|dl|dt|figcaption|figure|footer|h[1-6]|header|hr|li|main|nav|ol|p|pre|section|table|tbody|td|tfoot|th|thead|tr|ul)\b[^>]*>/gi;
function cut(text, length) {
    let part = text.substring(0, length);
    if (/[\uD800-\uDBFF]$/.test(part)) {
        part = part.slice(0, -1);
    }
    const entityStart = part.lastIndexOf('&');
    if (entityStart !== -1 && /^&#?[a-z0-9]*$/i.test(part.substring(entityStart)) && text.indexOf(';', entityStart) > -1) {
        part = part.substring(0, entityStart);
    }
    return part;
}
function trimCharacters(text, charLength, breakWord, more) {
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
    text = text.replace(/<(script|style)([\S\s]*?)>([\S\s]*?)<\/(script|style)>/ig, '');
    text = text.replace(SEPARATING_TAGS, ' ');
    text = text.replace(/(<([^>]+)>)/ig, '');
    text = new trim_php_1.default().trim(text).trim();
    text = text.replace(/\s+/g, sep);
    if (text.length > limit) {
        const lastSpace = text.lastIndexOf(sep, limit);
        if (breakWord || lastSpace < 1) {
            text = cut(text, limit);
        }
        else {
            text = text.substring(0, lastSpace);
        }
        text = text.trimEnd() + more;
    }
    return text;
}
module.exports = trimCharacters;
