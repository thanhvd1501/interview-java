import { prepareBody, searchCatalog } from './search-engine.js';
import { markdownSearchText } from './search-markdown.js';

let entries = [], defaults = new Map(), edits = new Map(), query = '', seq = 0, phase = 'loading', loadSeq = 0;
function report() {
  const {rows, total} = searchCatalog(entries, query, id => edits.get(id) ?? defaults.get(id));
  postMessage({ type:'result', seq, phase, rows, total });
}
async function load(url) {
  const token = ++loadSeq;
  phase = 'loading'; report();
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const data = await response.json();
    if (data.version !== 1 || !data.answers || typeof data.answers !== 'object') throw new Error('index');
    const corpus = new Map();
    for (const {id} of entries) {
      if (typeof data.answers[id] === 'string') corpus.set(id, prepareBody(data.answers[id]));
    }
    if (!corpus.size && entries.length) throw new Error('index');
    if (token !== loadSeq) return;
    defaults = corpus; phase = 'ready'; report();
  } catch {
    if (token !== loadSeq) return;
    phase = 'error'; report(); // titles and any personal answers still work
  }
}
function override(id, markdown) {
  if (typeof markdown === 'string') edits.set(id, prepareBody(markdownSearchText(markdown)));
  else edits.delete(id);
}
self.onmessage = ({data: m}) => {
  switch (m.type) {
    case 'init':
      entries = m.entries;
      edits.clear();
      for (const [id, value] of Object.entries(m.personal || {})) override(id, value);
      load(m.url); break;
    case 'query': query = m.query; seq = m.seq; report(); break;
    case 'edit': override(m.id, m.markdown); report(); break;
    case 'edits': edits.clear(); for (const [id, val] of Object.entries(m.personal || {})) override(id, val); report(); break;
    case 'retry': load(m.url); break;
  }
};
