// GitHub Pages serves a single document; these routes never require a server rewrite.
export const statuses = Object.freeze({
  all: 'Tất cả', not_started: 'Chưa học', learning: 'Đang học',
  review: 'Cần ôn', mastered: 'Đã vững',
});
export function catalog(data) {
  const topics = new Map(), entries = new Map(), practice = [];
  for (const card of data.cards) {
    for (const section of card.sections) {
      topics.set(section.id, {card, section});
      for (const question of section.questions) {
        const item = {question, section, card};
        entries.set(question.id, item);
        if (card.type !== 'guide') practice.push(item);
      }
    }
  }
  return {topics, entries, practice};
}
export function parseRoute(hash, index) {
  let parts;
  try { parts = decodeURIComponent(hash.replace(/^#\/?/, '')).split('/'); }
  catch { return {kind:'home'}; }
  const [kind,id] = parts;
  if (parts.length === 2 && kind === 'question' && index.entries.has(id)) return {kind,id};
  if (parts.length === 2 && kind === 'topic' && index.topics.has(id)) return {kind,id};
  if (parts.length === 1 && kind === 'review') return {kind};
  return {kind:'home'};
}
export function studyFilter(value) {
  return Object.hasOwn(statuses,value) ? value : 'all';
}
export function itemStatus(progress,id) {
  const status = progress[id]?.status;
  return status && status !== 'all' && Object.hasOwn(statuses,status) ? status : 'not_started';
}
export function nextInOrder(items, currentId, include) {
  const i = items.findIndex(({question}) => question.id === currentId);
  if (i < 0) return null;
  return items.slice(i + 1).find(include) || null;
}
export function cleanTitle(s) {
  return String(s || '').replace(/^Thẻ\s+\d+\s*[—–-]\s*/i,'').replace(/^\d+[.)]\s*/,'');
}
