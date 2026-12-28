import { marked } from 'marked';

const entities = { '&amp;':'&', '&lt;':'<', '&gt;':'>', '&quot;':'"', '&#39;':"'", '&nbsp;':' ' };
const decode = s => s.replace(/&(?:amp|lt|gt|quot|nbsp|#39);/g, m => entities[m]);
// Extract visible prose and code, not link destinations, HTML tags or diagram DSL.
// One line per visible block: queries never match accidental joins across separate paragraphs.
function flatten(t) {
  if (!t || t.type === 'space' || t.type === 'hr' || (t.type === 'code' && /^mermaid\b/i.test(t.lang || ''))) return '\n';
  if (t.type === 'html' || t.type === 'br') return /^<br/i.test(t.raw || '') || t.type === 'br' ? ' ' : '';
  if (t.type === 'list') return t.items.map(flatten).join('\n') + '\n';
  if (t.type === 'table') return [t.header, ...t.rows].flat().map(c => c.tokens.map(flatten).join('')).join('\n') + '\n';
  const body = t.tokens ? t.tokens.map(flatten).join('') : (t.text ?? '');
  return /^(?:paragraph|heading|code|blockquote|list_item)$/.test(t.type) ? '\n' + body + '\n' : body;
}
export function markdownSearchText(markdown) {
  const source = String(markdown ?? '');
  let body;
  try { body = marked.lexer(source).map(flatten).join(''); }
  catch { body = source; } // a malformed personal draft must not disable all search
  return decode(body).normalize('NFC').split(/\r?\n/).map(s => s.replace(/\s+/gu, ' ').trim()).filter(Boolean).join('\n');
}
