import { foldSearch, excerpt } from './search-text.js';

export function catalogTitles(data) {
  return data.cards.flatMap((card, cardIndex) => card.sections.flatMap((section, sectionIndex) =>
    section.questions.map(q => ({ id: q.id, text: q.text, section: section.title, card: card.title,
      cardIndex, sectionIndex, titleKey: foldSearch(q.text) }))));
}
export function catalogTopics(data) {
  return data.cards.flatMap((card,cardIndex)=>card.sections.map((section,sectionIndex)=>({
    id:'topic:'+section.id,sectionId:section.id,text:section.title,section:section.title,card:card.title,
    cardIndex,sectionIndex,kind:'topic',titleKey:foldSearch([section.title,...(section.tags||[]),card.title].join(' ')),
    topicTitle:foldSearch(section.title.replace(/^\d+[.)]\s*/,'')),
  })));
}
export function prepareBody(text) {
  return { text, key: text.split('\n').map(foldSearch).join('\n') };
}
export function searchCatalog(entries, query, getBody = () => undefined, limit = 40) {
  const needle = foldSearch(query);
  if (!needle) return { rows: [], total: 0 };
  const exactTopics=[], topics=[], titles=[], answers=[];
  let total = 0;
  for (const entry of entries) {
    let at = entry.titleKey.indexOf(needle);
    if(entry.kind==='topic'){
      if(at!==-1){total++; const group=entry.topicTitle===needle?exactTopics:topics;
        if(group.length<limit)group.push({id:entry.id,matchIn:'topic',snippet:entry.text});}
      continue;
    }
    if (at !== -1) {
      total++;
      if (titles.length < limit) titles.push({ id: entry.id, matchIn:'question', snippet: entry.text });
    } else {
      const body = getBody(entry.id);
      if (!body || (at = body.key.indexOf(needle)) < 0) continue;
      total++;
      if (titles.length + answers.length < limit)
        answers.push({ id: entry.id, matchIn:'answer', snippet: excerpt(body.text, needle, at) });
    }
  }
  return { rows: exactTopics.concat(titles,topics,answers).slice(0, limit), total };
}
