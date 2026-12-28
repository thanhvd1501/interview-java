import {getAnswer} from '../utils/storage.js';
import {createAnswerViewer} from './answer-viewer.js';
import {findSearchRange} from '../utils/search-text.js';
import {normalizeDifficulty,metadataTags,difficultyLabels} from '../utils/question-metadata.js';

const states={
  not_started:['Chưa học','circle'],learning:['Đang học','half'],review:['Cần ôn','repeat'],mastered:['Đã vững','check']
};
const paths={
  circle:'<circle cx="12" cy="12" r="7.5"/>',
  half:'<circle cx="12" cy="12" r="7.5"/><path d="M12 4.5a7.5 7.5 0 0 1 0 15z" fill="currentColor" stroke="none"/>',
  repeat:'<path d="M19 8a8 8 0 1 0 .3 7M19 3v5h-5"/>',check:'<circle cx="12" cy="12" r="9"/><path d="m7.5 12 3 3 6-6"/>',
  chevron:'<path d="m6 9 6 6 6-6"/>',focus:'<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>',
  bookmark:'<path d="M6 4h12v16l-6-4-6 4V4z"/>',
  edit:'<path d="m15.5 4.5 4 4L9 19l-5 1 1-5zM13.5 6.5l4 4"/>',
  next:'<path d="M4 12h15m-6-6 6 6-6 6"/>',back:'<path d="M20 12H5m6-6-6 6 6 6"/>',
};
const make=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!=null)el.textContent=text;return el;};
function icon(key){const s=make('span','reader-icon');s.setAttribute('aria-hidden','true');s.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+paths[key]+'</svg>';return s;}
function btn(label,symbol,cls='',trailing=false){const b=make('button','reader-ctl '+cls);b.type='button';if(symbol&&!trailing)b.append(icon(symbol));b.append(document.createTextNode(label));if(symbol&&trailing)b.append(icon(symbol));return b;}
let seq=0;

export function createQuestionCard(container,question,progress={},callbacks={}) {
  const root=make('article','study-question'+(callbacks.focused?' question-focused':''));
  root.dataset.questionId=question.id;
  const id='reader-question-'+(++seq), body=make('div','question-panel');body.id=id;body.hidden=true;
  const header=make(callbacks.focused?'div':'button','question-header');if(!callbacks.focused)header.type='button';
  if(!callbacks.focused){header.setAttribute('aria-controls',id);header.setAttribute('aria-expanded','false');}
  const number=make('span','question-index',String(question.index??question.number??'').padStart(2,'0'));
  const title=make(callbacks.focused?'h1':'span','question-text',question.text);if(callbacks.focused)title.tabIndex=-1;const status=make('span','reader-status');
  const headerWrap=make('div','question-header-wrap'), copy=make(callbacks.focused?'div':'span','question-copy');
  const tags=make('span','question-meta'), difficulty=normalizeDifficulty(question);
  if(difficulty){
    const tag=make('span','question-tag difficulty-tag',difficultyLabels[difficulty]);
    tag.dataset.difficulty=difficulty; tags.append(tag);
  }
  for(const tag of metadataTags(question)) tags.append(make('span','question-tag hashtag','#'+tag));
  if(question.isFrequent===true) tags.append(make('span','question-tag frequent-tag','Hay gặp'));
  copy.append(title);if(tags.childElementCount)copy.append(tags);
  header.append(number,copy,status);if(!callbacks.focused)header.append(icon('chevron'));
  const bookmark=make('button','question-bookmark');
  bookmark.type='button';bookmark.setAttribute('aria-label','Lưu câu hỏi: '+question.text);
  bookmark.append(icon('bookmark'));
  bookmark.disabled=typeof callbacks.onBookmark!=='function';
  headerWrap.append(header,bookmark);
  root.append(headerWrap,body);container.append(root);
  const tools=make('div','question-reader-tools'), focus=btn('Đọc tập trung','focus'), edit=btn('Chỉnh sửa','edit');

  if(!callbacks.focused) tools.append(focus);
  tools.append(edit);
  const contents=make('div','question-answer'), actions=make('div','question-grading');
  const review=btn('Cần ôn','repeat','quick-status'), mastered=btn('Đã vững','check','quick-status');
  const select=make('select','reader-status-select');select.setAttribute('aria-label','Đổi trạng thái');
  for(const [value,[label]] of Object.entries(states))select.append(new Option(label,value));
  const selectWrap=make('label','reader-status-wrap');
  selectWrap.append(make('span','reader-status-caption','Đổi trạng thái'),select);
  const next=btn(callbacks.isGuide?'Bài tiếp theo':'Câu tiếp','next','question-next',true);
  if(!callbacks.isGuide)actions.append(review,mastered); actions.append(selectWrap,next);
  const end=make('div','reader-list-end');end.hidden=true;
  const all=btn('Xem tất cả');end.append(make('span','',callbacks.isGuide?'Đã hết bài trong bộ lọc.':'Đã hết câu trong bộ lọc.'),all);
  const panelStack=make('div','question-panel-stack'); panelStack.append(tools,contents,actions,end);body.append(panelStack);
  const call=(name,...args)=>callbacks[name]?.(question.id,...args);
  let opened=false, dead=false, generation=0, searchTicket=0, viewer=null, pending=null;
  function update(p){
    const key=p?.status in states?p.status:'not_started';
    const [label,symbol]=states[key]; root.dataset.status=key;status.dataset.status=key;
    status.replaceChildren(icon(symbol),document.createTextNode(label));select.value=key;
    review.setAttribute('aria-pressed',String(key==='review'));mastered.setAttribute('aria-pressed',String(key==='mastered'));
  }
  update(progress);
  let bookmarked=false;
  function setBookmarked(value){
    bookmarked=value===true;
    root.dataset.bookmarked=String(bookmarked);
    bookmark.setAttribute('aria-pressed',String(bookmarked));
    bookmark.title=bookmarked?'Bỏ lưu câu hỏi':'Lưu câu hỏi';
  }
  setBookmarked(callbacks.bookmarked ?? (question.bookmarked===true));
  bookmark.onclick=()=>call('onBookmark',!bookmarked);
  function grade(key){call('onStatusChange',key);}
  function setEndOfList(value){end.hidden=!value;next.hidden=Boolean(value);}
  setEndOfList(Boolean(callbacks.endOfList));
  if(!callbacks.focused)header.onclick=()=>call('onToggle',!opened);
  focus.onclick=()=>call('onFocus');edit.onclick=()=>call('onEdit');
  next.onclick=()=>call('onNext');all.onclick=()=>call('onShowAll');
  select.onchange=()=>{const key=select.value;select.value=root.dataset.status;grade(key);};
  review.onclick=()=>grade('review');mastered.onclick=()=>grade('mastered');
  function discardViewer(){viewer?.destroy();viewer=null;contents.replaceChildren();}
  function load(rawPromise,restore) {
    const version=++generation;
    discardViewer();
    const waiting=make('div','reader-waiting','Đang tải đáp án…');waiting.setAttribute('role','status');contents.replaceChildren(waiting);
    const live=()=>!dead && opened && generation===version && root.isConnected;
    const task=(async()=>{
      try{
        const markdown=await rawPromise;
        if(!live())return;
        if(typeof markdown!=='string')throw Error('unavailable');
        contents.replaceChildren();viewer=createAnswerViewer(contents,markdown,{
          title:question.text,focusMode:callbacks.focused,
          onHeading:key=>{if(live())call('onHeading',key);}
        });
        await viewer.ready;
        if(restore && live())await viewer.reveal({heading:restore});
      }catch{
        if(!live())return;
        discardViewer();const box=make('div','reader-error'),label=make('p','','Không tải được đáp án. Tiến độ của bạn vẫn được giữ nguyên.');
        label.setAttribute('role','alert');const retry=btn('Thử lại');
        retry.onclick=()=>load(getAnswer(question.id));box.append(label,retry);contents.append(box);
      }
    })();
    pending=task;return task;
  }
  function showTitleMatch(query) {
    title.textContent=question.text;const hit=findSearchRange(question.text,query);
    if(!hit)return false;
    const [start,end]=hit;title.replaceChildren(document.createTextNode(question.text.slice(0,start)),
      make('mark','reader-match',question.text.slice(start,end)),document.createTextNode(question.text.slice(end)));
    (callbacks.focused?title:header).focus({preventScroll:true});header.scrollIntoView({block:'center',behavior:'instant'});return true;
  }
  async function expand(options={}) {
    const ticket=++searchTicket;
    if(dead)return false;
    if(!opened){
      opened=true;if(!callbacks.focused)header.setAttribute('aria-expanded','true');root.classList.add('is-open');body.classList.toggle('question-panel-enter',!options.query&&!options.heading);body.hidden=false;load(getAnswer(question.id));
    }
    await pending;
    if(ticket!==searchTicket || !opened || dead || !root.isConnected)return false;
    if(options.query && options.matchIn==='question')return showTitleMatch(options.query);
    if(viewer && (options.heading || options.query))return viewer.reveal(options);
    return false;
  }
  function collapse(){
    ++generation;++searchTicket;opened=false;pending=null;discardViewer();body.hidden=true;body.classList.remove('question-panel-enter');
    root.classList.remove('is-open');if(!callbacks.focused)header.setAttribute('aria-expanded','false');title.textContent=question.text;
  }
  return {el:root,header:callbacks.focused?title:header,expand,collapse,update,setBookmarked,setEndOfList,
    async refreshAnswer(markdown){
      if(!opened)return;
      const version=++searchTicket, value=markdown===undefined?await getAnswer(question.id):markdown;
      if(dead || !opened || version!==searchTicket)return;
      if(viewer && typeof value==='string')return viewer.update(value);
      return load(Promise.resolve(value));
    },
    destroy(){dead=true;collapse();root.remove();}};
}
