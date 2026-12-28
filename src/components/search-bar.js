import indexUrl from 'virtual:study-search-index';
import { getAllAnswers } from '../utils/storage.js';
import { catalogTitles, catalogTopics, searchCatalog } from '../utils/search-engine.js';
import { findSearchRange } from '../utils/search-text.js';
import { icon, shortTitle } from '../utils/icons.js';
import { el, button, openDialog } from './dialog.js';
import '../styles/search.css';

function highlight(host, text, query) {
  const range = findSearchRange(text, query);
  if (!range) { host.textContent = text; return; }
  host.append(text.slice(0, range[0]), el('mark', '', text.slice(...range)), text.slice(range[1]));
}

/** One reusable worker; the default corpus is requested only when a learner opens search. */
export function createSearchBar(container, questionsData, onSelect) {
  const catalog = [...catalogTitles(questionsData),...catalogTopics(questionsData)];
  const byId = new Map(catalog.map(e => [e.id, e]));
  const trigger = button('', () => open(), 'study-search-trigger');
  trigger.setAttribute('aria-label', 'Tìm câu hỏi, đáp án, chủ đề');
  trigger.setAttribute('aria-haspopup','dialog');
  trigger.title = 'Tìm câu hỏi, đáp án, chủ đề (Ctrl/Cmd+K)';
  trigger.innerHTML = icon('search',18) + '<span>Tìm câu hỏi, đáp án, chủ đề...</span><kbd>Ctrl K</kbd>';
  container.replaceChildren(trigger);

  let worker, dialog, input, list, notice, count, help, clear, retry, current = [], active = -1;
  let revision = 0, lastQuery = '', phase = 'idle', restoring = null;
  function spawn() {
    try {
      worker = new Worker(new URL('../utils/search-worker.js', import.meta.url), {type:'module'});
      worker.onmessage = ({data}) => {
        if (data.type !== 'result') return;
        phase = data.phase;
        if (!dialog || data.seq !== revision) return;
        draw(data, data.phase !== 'loading');
      };
      worker.onerror = () => {
        worker?.terminate(); worker = null; phase = 'error';
        if (dialog) draw(searchCatalog(catalog, lastQuery));
      };
      phase = 'loading';
      worker.postMessage({type:'init', entries:catalog, personal:getAllAnswers(),
        url:new URL(indexUrl, location.href).href});
    } catch { worker = null; phase = 'error'; }
  }

  function setActive(i, scroll = false) {
    if (!dialog) return;
    const prev = list.children[active];
    if (prev) prev.setAttribute('aria-selected','false');
    active = i >= 0 && i < current.length ? i : -1;
    const option = list.children[active];
    if (option) {
      option.setAttribute('aria-selected','true');
      input.setAttribute('aria-activedescendant', option.id);
      if (scroll) option.scrollIntoView({block:'nearest'});
    } else input.removeAttribute('aria-activedescendant');
  }

  function select(i) {
    const result = current[i], q = lastQuery;
    if (!result || !dialog) return;
    const state = {query:q, selectedId:result.id, scrollTop:list.scrollTop};
    dialog.close(); // release focus and scroll lock before routing to the reader
    onSelect?.({...byId.get(result.id), ...result}, q, state);
  }

  function draw({rows, total}, complete = false) {
    if (!dialog) return;
    const previous = current[active]?.id, scrollTop = list.scrollTop;
    current = rows; active = -1;
    const fragment = document.createDocumentFragment();
    rows.forEach((item,i) => {
      const entry = byId.get(item.id);
      const option = el('div','study-search-option');
      option.id = 'study-search-option-' + i; option.setAttribute('role','option');
      option.setAttribute('aria-selected','false');
      const meta = el('div','study-search-meta', shortTitle(entry.card) + ' / ' + shortTitle(entry.section));
      const title = el('strong','',entry.kind==='topic'?shortTitle(entry.text):entry.text);
      if (item.matchIn === 'question') { title.textContent = ''; highlight(title, entry.text, lastQuery); }
      option.append(meta,title);
      if(item.matchIn==='topic')option.append(el('span','study-search-tag','Chủ đề · Mở danh sách'));
      if (item.matchIn === 'answer') {
        const excerpt = el('div','study-search-excerpt');
        excerpt.append(el('span','study-search-tag','Trong đáp án'));
        const q = el('span'); highlight(q, item.snippet, lastQuery); excerpt.append(q);
        option.append(excerpt);
      }
      option.addEventListener('pointermove',() => setActive(i));
      option.addEventListener('click',() => select(i));
      fragment.append(option);
    });
    list.replaceChildren(fragment);
    const desired = restoring?.selectedId || previous;
    const idx = desired ? rows.findIndex(r => r.id === desired) : -1;
    setActive(idx >= 0 ? idx : rows.length ? 0 : -1);
    if (restoring && (idx >= 0 || complete)) {
      list.scrollTop = restoring.scrollTop || 0;
      if (idx >= 0 && !restoring.scrollTop) list.children[idx]?.scrollIntoView({block:'nearest'});
      restoring = null;
    } else list.scrollTop = scrollTop;
    retry.hidden = phase !== 'error';
    notice.textContent = phase === 'loading' ? 'Đang tải chỉ mục đáp án. Bạn có thể tìm theo tiêu đề ngay.'
      : phase === 'error' ? 'Không tải được chỉ mục đáp án. Tìm theo tiêu đề vẫn hoạt động.' : '';
    notice.hidden = !notice.textContent;
    count.textContent = !lastQuery ? '' : (total ? (total > rows.length ? 'Hiện '+rows.length+' / '+total+' kết quả' : total+' kết quả')
      : (phase === 'loading' ? 'Chưa khớp tiêu đề.' : worker && !complete && phase === 'ready' ? 'Đang tìm trong đáp án…'
      : 'Không tìm thấy kết quả. Hãy thử từ khóa khác.'));
    help.hidden = Boolean(lastQuery);
    clear.hidden = !lastQuery;
    input.setAttribute('aria-expanded', String(rows.length > 0));
    list.dataset.resultQuery = lastQuery;
    list.dataset.fullTextReady = String(complete && phase === 'ready');
    list.hidden = !rows.length;
  }

  function run(keep = false) {
    if (!dialog) return;
    lastQuery = input.value.trim();
    if (!keep) { restoring = null; active = -1; list.scrollTop = 0; }
    ++revision;
    // Remove stale options synchronously; Enter cannot select the previous query's result.
    current = []; active = -1;
    draw(searchCatalog(catalog,lastQuery));
    worker?.postMessage({type:'query',query:lastQuery,seq:revision});
  }
  function open(state = {}) {
    if (dialog) { input.focus(); return; }
    const opener = document.activeElement instanceof HTMLElement && document.activeElement !== document.body
      ? document.activeElement : trigger;
    dialog = openDialog({title:'Tìm trong thư viện', className:'study-search-dialog',trigger:opener,
      onClosed:() => { dialog = null; current = []; active = -1; ++revision; restoring = null; }});
    const cancel = dialog.element.querySelector('.tool-close');
    if (cancel) {cancel.textContent = 'Hủy'; cancel.setAttribute('aria-label','Hủy tìm kiếm');cancel.title = 'Hủy tìm kiếm';}
    const field = el('div','study-search-field');
    const glass = el('span'); glass.innerHTML = icon('search');
    input = el('input','study-search-input'); input.type = 'search'; input.autocomplete = 'off';
    input.spellcheck = false; input.setAttribute('aria-label','Từ khóa tìm kiếm');
    input.placeholder = 'Từ khóa, ==, @Transactional…';
    input.setAttribute('role','combobox'); input.setAttribute('aria-autocomplete','list');
    input.setAttribute('aria-controls','study-search-list'); input.setAttribute('aria-expanded','false');
    clear = button('Xóa',() => {input.value=''; run(); input.focus();},'study-search-clear');
    clear.setAttribute('aria-label','Xóa từ khóa'); clear.hidden = true;
    field.append(glass,input,clear);
    const feedback = el('div','study-search-feedback');
    notice = el('span'); notice.setAttribute('role','status');
    retry = button('Thử lại',() => {
      if (!worker) spawn();
      else {phase = 'loading'; worker.postMessage({type:'retry',url:new URL(indexUrl,location.href).href});}
      run(true);
    },'study-search-retry'); retry.hidden = true;
    feedback.append(notice,retry);
    count = el('p','study-search-count'); count.setAttribute('role','status');
    help = el('p','study-search-help','Tìm cả khi không gõ dấu. Dùng ↑ ↓ để chọn và Enter để mở bài.');
    list = el('div','study-search-options'); list.id = 'study-search-list'; list.setAttribute('role','listbox');
    list.setAttribute('aria-label','Kết quả tìm kiếm'); list.hidden = true;
    dialog.body.append(field,feedback,count,help,list);
    // A nonempty native search field consumes Escape to clear itself on Chromium.
    // In this command palette Escape always exits; clearing is a separate control.
    dialog.element.addEventListener('keydown',e => {
      if (e.key === 'Escape' && !e.isComposing && dialog?.isTop()) {
        e.preventDefault(); e.stopPropagation(); dialog.close();
      }
    },true);
    input.addEventListener('input',() => run());
    input.addEventListener('keydown',e => {
      if (e.isComposing || !current.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        setActive(Math.max(0,Math.min(current.length-1, active+(e.key==='ArrowDown'?1:-1))),true);
      } else if (e.key === 'Enter') {e.preventDefault(); select(active);}
    });
    restoring = state.selectedId ? state : null; input.value = state.query || '';
    if (!worker) spawn();
    run(true); input.focus({preventScroll:true});
  }
  function key(e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && !e.altKey && !e.defaultPrevented &&
        !e.target.closest?.('textarea,[contenteditable="true"],dialog:not(.study-search-dialog)') &&
        !document.querySelector('dialog[open]:not(.study-search-dialog)')) { e.preventDefault(); open(); }
  }
  function onEdit({detail}) {
    if (detail?.id) worker?.postMessage({type:'edit', id:detail.id, markdown:detail.markdown});
  }
  function sync(e) {
    if (e.key == null || e.key === 'interview_prep_answers') worker?.postMessage({type:'edits',personal:getAllAnswers()});
  }
  document.addEventListener('keydown',key);
  window.addEventListener('study:answer',onEdit);
  window.addEventListener('storage',sync);
  return {open,close:() => dialog?.close(),clear:() => {if(dialog){input.value=''; run();}},
    update:() => worker?.postMessage({type:'edits',personal:getAllAnswers()}),
    destroy() {
      dialog?.close();worker?.terminate();trigger.remove();document.removeEventListener('keydown',key);
      window.removeEventListener('study:answer',onEdit); window.removeEventListener('storage',sync);
    }};
}
