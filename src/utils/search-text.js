/** Literal, accent-insensitive Vietnamese search; punctuation is meaningful (==, C++, @…). */
const marks = /\p{M}/gu;
export function foldSearch(value) {
  return String(value ?? '').toLowerCase().normalize('NFD').replace(marks, '')
    .replace(/đ/g, 'd').replace(/\s+/gu, ' ').trim();
}

/** Map folded offsets back to DOM/UTF-16 offsets, including decomposed accents and whitespace runs. */
export function findSearchRange(value, query) {
  const original = String(value ?? ''), needle = foldSearch(query);
  if (!needle) return null;
  const folded = foldSearch(original), at = folded.indexOf(needle);
  if (at < 0) return null;
  // Most excerpts are NFC Vietnamese, already trimmed and single spaced.
  if (folded.length === original.length && original.normalize('NFC') === original &&
      !/^\s|\s$|\s{2,}|\p{M}/u.test(original)) return [at, at + needle.length];
  let p = 0, start = -1, end = 0, offset = 0, inSpace = false;
  for (const char of original) {
    const i = offset; offset += char.length;
    const unit = char.toLowerCase().normalize('NFD').replace(marks, '').replace(/đ/g, 'd');
    if (unit === '') { if (p === at + needle.length) end = offset; continue; }
    const space = /^\s+$/u.test(unit);
    if (space && (!p || inSpace)) { if (p === at + needle.length && start >= 0) end = offset; continue; }
    inSpace = space;
    if (p < at + needle.length && p + (space ? 1 : unit.length) > at && start < 0) start = i;
    p += space ? 1 : unit.length;
    if (p >= at + needle.length) {
      if (!end) end = offset;
      else break;
    }
  }
  return start < 0 ? null : [start, end || original.length];
}

/** No DOM/HTML interpolation for excerpts, including user-authored Markdown. */
export function excerpt(text, needle, approximateIndex = -1) {
  let start = approximateIndex;
  if (start < 0 || foldSearch(text.slice(start, start + needle.length)) !== needle) {
    start = findSearchRange(text, needle)?.[0] ?? 0;
  }
  const left = Math.max(0, start - 44), right = Math.min(text.length, start + needle.length + 80);
  return (left ? '…' : '') + text.slice(left, right).replace(/\n+/g, ' ') + (right < text.length ? '…' : '');
}
