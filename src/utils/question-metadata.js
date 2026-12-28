/** Backwards-compatible presentation only: legacy records do not contain these fields. */
import {foldSearch} from './search-text.js';

const difficultyAliases = new Map([
  ['basic', 'basic'], ['easy', 'basic'], ['beginner', 'basic'], ['co ban', 'basic'],
  ['medium', 'medium'], ['intermediate', 'medium'], ['normal', 'medium'], ['trung binh', 'medium'],
  ['advanced', 'advanced'], ['hard', 'advanced'], ['nang cao', 'advanced'],
]);

/** The unknown/absent case remains unspecified and is never assumed to be basic. */
export function normalizeDifficulty(question) {
  const raw = question?.difficulty;
  return typeof raw === 'string' ? difficultyAliases.get(foldSearch(raw)) || '' : '';
}

export const difficultyLabels = Object.freeze({
  basic: 'Cơ bản', medium: 'Trung bình', advanced: 'Nâng cao',
});

/** Preserve explicitly authored tags; remove redundant hash prefix and duplicate labels. */
export function metadataTags(question) {
  if (!Array.isArray(question?.tags)) return [];
  const result = [], seen = new Set();
  for (const tag of question.tags) {
    if (typeof tag !== 'string') continue;
    const clean = tag.trim().replace(/^#+\s*/, '');
    const key = foldSearch(clean);
    if (key && !seen.has(key)) { seen.add(key); result.push(clean); }
  }
  return result;
}
