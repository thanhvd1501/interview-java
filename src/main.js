import './style.css';
import {questionsData as data} from './data/questions.js';
import {storage, summarizeProgress} from './utils/storage.js';
import {catalog, parseRoute, studyFilter, itemStatus, nextInOrder, cleanTitle, statuses} from './utils/study-route.js';
import {createSidebar} from './components/sidebar.js';
import {renderOverview} from './components/overview.js';
import {createQuestionCard} from './components/question-card.js';
import {createSearchBar} from './components/search-bar.js';
import {icon,topicIcon} from './utils/icons.js';
import {foldSearch} from './utils/search-text.js';
import {normalizeDifficulty,metadataTags} from './utils/question-metadata.js';

const $ = id => document.getElementById(id);
const main = $('main-content'), rail = $('sidebar'), navToggle = $('sidebar-toggle');
const desktop = matchMedia('(min-width: 1200px)'), small = matchMedia('(max-width: 767px)');
const index = catalog(data);
const entriesForTopic = new Map([...index.topics].map(([id,{section}]) =>
  [id, section.questions.map(q=>index.entries.get(q.id))]));
const h = (tag, cl, text) => {
  const el = document.createElement(tag);
  if (cl) el.className = cl;
  if (text !== undefined) el.textContent = text;
  return el;
};
function button(text,cl,onClick) {
  const b = h('button',cl,text); b.type='button'; b.addEventListener('click',onClick); return b;
}
function announce(msg) { $('app-live').textContent = msg; }
const focused = (el) => el?.focus({preventScroll:true});
const gid = (row) => row?.question?.id;
const difficultyOptions = Object.freeze({all:'Tất cả',basic:'Cơ bản',medium:'Trung bình',advanced:'Nâng cao',unclassified:'Chưa phân loại'});
const firstTopic = index.topics.has('c1_s1') ? 'c1_s1' : index.topics.keys().next().value;
const stateKey = 'interviewStudyV2';
const storedState = () => history.state?.[stateKey] || {};
function setState(value) { history.replaceState({...history.state,[stateKey]:value},''); }
history.scrollRestoration = 'manual';
let route = parseRoute(location.hash,index), seq=0, view=null;
let saved = storage.getSettings(), progress = storage.getAllProgress(), totals = summarizeProgress(data,progress);
let drawer=false, collapsed=!!saved.sidebarCollapsed, theme=saved.theme === 'dark' ? 'dark' : 'light';
let bookmarks = saved.bookmarks && typeof saved.bookmarks==='object' ? saved.bookmarks : {};
function isBookmarked(question) { return Object.hasOwn(bookmarks, question.id) ? bookmarks[question.id]===true : question.bookmarked===true; }
function setBookmarked(id,value) {
  const current=storage.getSettings().bookmarks;
  const next={...(current && typeof current==='object'?current:{}),[id]:!!value};
  if(!storage.setSettings({bookmarks:next})) { announce('Không thể lưu đánh dấu. Hãy thử lại.'); return; }
  bookmarks=next; view?.cards?.get(id)?.setBookmarked(!!value);
  view?.applyRows(); updateCounts();
  announce(value?'Đã lưu câu hỏi để ôn sau.':'Đã bỏ lưu câu hỏi.');
}
function facetState(x={}) { return {filter:studyFilter(x.filter), difficulty:Object.hasOwn(difficultyOptions,x.difficulty)?x.difficulty:'all', topicQuery:typeof x.topicQuery==='string'?x.topicQuery:'', bookmarkedOnly:!!x.bookmarkedOnly, frequentOnly:!!x.frequentOnly}; }
function matchesFacets(question,ctx) {
  return (!ctx.bookmarkedOnly || isBookmarked(question)) && (!ctx.frequentOnly || question.isFrequent===true) &&
    (ctx.difficulty==='all' || (normalizeDifficulty(question)||'unclassified')===ctx.difficulty) &&
    (!foldSearch(ctx.topicQuery) || foldSearch([question.text,...metadataTags(question).flatMap(tag=>[tag,'#'+tag])].join(' ')).includes(foldSearch(ctx.topicQuery)));
}
function matchesRow(item,ctx) { return matchesFacets(item.question,ctx) && (ctx.filter==='all'||itemStatus(progress,gid(item))===ctx.filter); }
let headingTimer=0, pendingLast=null, scrollTimer=0;
function flushReading() {
  clearTimeout(headingTimer);
  if (pendingLast) { storage.setSettings({lastReading:pendingLast}); saved.lastReading=pendingLast; pendingLast=null; }
}
function record(id,heading='',defer=false) {
  const info=index.entries.get(id);
  if (!info) return;
  const previous=pendingLast || saved.lastReading;
  if (previous?.id===id && previous.heading===heading) return;
  pendingLast={id,sectionId:info.section.id,heading:heading || ''};
  clearTimeout(headingTimer);
  if (defer) headingTimer=setTimeout(flushReading,180); else flushReading();
}
function saveView(extra={}) {
  clearTimeout(scrollTimer);
  // Only save an entry if it still describes what is on screen.
  if (activeHref!==location.href) return;
  const el=document.activeElement;
  const row=el?.closest('[data-row]')?.dataset.row;
  const last = pendingLast || saved.lastReading;
  const article = route.kind==='question' ? view?.cards?.get(route.id)?.el : null;
  const reading = article && last?.id===route.id ? {
    heading:last.heading || '', detailsOpen:article.querySelector('.reader-detail-toggle')?.getAttribute('aria-expanded')==='true'
  } : {};
  setState({...storedState(),scroll:main.scrollTop,...reading,...(row?{row}:{}),...extra});
}
function routeHash(kind,id) { return '#/' + (kind==='home'?'':kind+(id?'/'+encodeURIComponent(id):'')); }
let activeHref=location.href;
function go(kind,id,opts={},replace=false,returnExtra={}) {
  flushReading(); saveView(returnExtra);
  const hash=routeHash(kind,id);
  const next={...opts, internal:true, previous:replace?storedState().previous:location.hash || '#/'};
  history[replace?'replaceState':'pushState']({[stateKey]:next},'',hash);
  render();
}
function openTopic(id) { if(index.topics.has(id)) go('topic',id); }
function goHome() { go('home'); }
function listHash(id,fromReview) {return fromReview?'#/review':routeHash('topic',id);}
function backToList() {
  const st=storedState(), q=index.entries.get(route.id);
  if(!q) return goHome();
  const target=listHash(q.section.id,st.fromReview);
  if (st.previous === target && st.internal) { history.back(); return; }
  go(st.fromReview?'review':'topic',st.fromReview?null:q.section.id,{
    ...facetState(st),row:route.id
  },true);
}
function openItem(id,opts={},returnExtra={}) {
  const {focused:focusMode,fromReview,heading,query,matchIn}=opts;
  if (!index.entries.has(id)) return;
  go('question',id,{focusMode:!!focusMode,...facetState(opts),fromReview:!!fromReview,
    heading:heading || '',query:query || '',matchIn:matchIn || ''},false,returnExtra);
}
function syncDrawer() {
  if (desktop.matches) drawer=false;
  const open=desktop.matches?!collapsed:drawer;
  document.body.classList.toggle('drawer-open',!desktop.matches&&drawer);
  document.body.classList.toggle('nav-collapsed',desktop.matches&&collapsed);
  rail.inert=!open;
  main.inert=!desktop.matches&&drawer;
  navToggle.setAttribute('aria-expanded',String(open));
  navToggle.setAttribute('aria-label',open?'Thu gọn điều hướng':'Mở điều hướng');
  $('sidebar-scrim').tabIndex=-1;
}
function closeDrawer(restore=false) {
  const was=drawer; drawer=false; syncDrawer();
  if(was&&restore) focused(navToggle);
}
function browse() {
  const library=main.querySelector('#overview-library-title');
  if(library) {
    library.scrollIntoView({block:'start',behavior:'instant'}); focused(library); return;
  }
  if(desktop.matches) {collapsed=false;syncDrawer();storage.setSettings({sidebarCollapsed:false});}
  else {drawer=true;syncDrawer();}
  focused(rail.querySelector('[aria-current],button,a'));
}
navToggle.addEventListener('click',()=>{
  if (desktop.matches) { collapsed=!collapsed; storage.setSettings({sidebarCollapsed:collapsed}); }
  else drawer=!drawer;
  syncDrawer(); if(drawer) focused(rail.querySelector('[aria-current],button,a'));
});
$('sidebar-scrim').addEventListener('click',()=>closeDrawer(true));
document.addEventListener('keydown',e=>{
  if(!drawer||document.querySelector('dialog[open]')) return;
  if(e.key==='Escape'){e.preventDefault();closeDrawer(true);return;}
  if(e.key!=='Tab') return;
  const stops=[navToggle,...Array.from(rail.querySelectorAll('a[href],button:not([disabled]),[tabindex="0"]')).filter(n=>n.getClientRects().length)];
  const i=stops.indexOf(document.activeElement),next=(i+(e.shiftKey?-1:1)+stops.length)%stops.length;
  e.preventDefault();focused(stops[next]);
});
desktop.addEventListener('change',syncDrawer);
small.addEventListener('change',()=>{if(route.kind==='question'){saveView();render({restore:true});}});
function applyTheme() {
  document.documentElement.dataset.theme=theme;
  const b=$('theme-toggle');
  const label=theme==='dark'?'Chuyển sang giao diện sáng':'Chuyển sang giao diện tối';
  b.innerHTML=icon(theme==='dark'?'sun':'moon'); b.setAttribute('aria-label',label); b.title=label;
  window.dispatchEvent(new CustomEvent('study:theme',{detail:{theme}}));
}
$('theme-toggle').addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';applyTheme();storage.setSettings({theme});});
$('home-btn').addEventListener('click',e=>{e.preventDefault();goHome();});
const sidebar=createSidebar(rail,data,{onTopic:openTopic,onHome:goHome});
const search=createSearchBar($('search-container'),data,(result,query,ui)=>{
  closeDrawer();
  if(result.matchIn==='topic') {
    go('topic',result.sectionId,{},false,{search:ui});return;
  }
  const inTopic=currentSectionId()===index.entries.get(result.id)?.section.id;
  openItem(result.id,{...(inTopic?facetState(storedState()):{}),query,matchIn:result.matchIn,fromReview:false}, {search:ui});
});
async function openCards(scope) {
  const id=currentSectionId();
  const {openFlashcards}=await import('./components/flashcard-mode.js');
  openFlashcards({data,sectionId:id&&index.topics.get(id)?.card.type!=='guide'?id:undefined,
    scope:scope || (id&&index.topics.get(id)?.card.type!=='guide'?'topic':'all')});
}
async function openStats() {
  const {openProgress}=await import('./components/progress-tracker.js');
  openProgress({data,onReview:()=>go('review')});
}
$('flashcard-btn').addEventListener('click',()=>openCards());
$('stats-btn').addEventListener('click',openStats);
function currentSectionId() {
  return route.kind==='question'?index.entries.get(route.id)?.section.id:route.kind==='topic'?route.id:null;
}
function dispose() {
  if(view?.cards) for(const card of view.cards.values()) card.destroy();
  view=null; main.replaceChildren();
}
function overview() {
  const last=saved.lastReading;
  const info=index.entries.get(last?.id);
  // An obsolete question ID deliberately falls back to the first-visit Java Core card.
  renderOverview(main,{
    data,progress,totals:{...totals,guide:totals.guides},last:info || null,
    onStart:()=>info?openItem(info.question.id,{heading:last.heading}):
      openItem(index.topics.get(firstTopic).section.questions[0].id),
    onBrowse:browse,onCards:()=>openCards('all'),onTopic:openTopic,onReview:()=>go('review')
  });
}
// Shared by topic controls across route changes, without retaining old toolbars.
function dismissOutsideTopicMenu(event) {
  for (const open of main.querySelectorAll('.topic-options[open]'))
    if (!open.contains(event.target)) open.open=false;
}
for (const event of ['pointerdown','focusin','click'])
  document.addEventListener(event,dismissOutsideTopicMenu,true);

function makeTopicMenu(className,id) {
  const root=h('details','topic-options '+className), trigger=h('summary','topic-control');
  const panel=h('div','topic-options-popover');
  panel.id=id; trigger.setAttribute('aria-controls',id);
  root.append(trigger,panel);
  const close=()=>{root.open=false;focused(trigger);};
  root.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&root.open){e.preventDefault();e.stopPropagation();close();}
  });
  return {root,trigger,panel,close};
}

function difficultyMenu(onPick) {
  const {root,trigger,panel,close}=makeTopicMenu('topic-level','topic-difficulty-options');
  trigger.id='topic-difficulty';
  trigger.setAttribute('aria-haspopup','menu');
  trigger.append(h('span','','Mức độ:'),h('span','topic-level-value'));
  trigger.insertAdjacentHTML('beforeend',icon('chevron-down',14));
  panel.setAttribute('role','menu');panel.setAttribute('aria-label','Mức độ');
  const choices=Object.entries(difficultyOptions).map(([value,label])=>{
    const choice=button(label,'topic-option topic-choice',()=>{onPick(value);close();});
    choice.dataset.difficulty=value;choice.tabIndex=-1;
    choice.setAttribute('role','menuitemradio');choice.insertAdjacentHTML('beforeend',icon('check',16));
    panel.append(choice);return choice;
  });
  const current=()=>choices.find(c=>c.getAttribute('aria-checked')==='true')||choices[0];
  root.addEventListener('toggle',()=>{if(root.open&&root.isConnected)focused(current());});
  root.addEventListener('keydown',e=>{
    const i=choices.indexOf(e.target), n=choices.length;
    if(e.key==='Tab'&&root.open){close();return;} // Native Tab now continues from the trigger.
    if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;
    if(!root.open&&e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;
    e.preventDefault();
    if(!root.open){root.open=true;return;}
    const next=e.key==='Home'?0:e.key==='End'?n-1:(i+(e.key==='ArrowDown'?1:-1)+n)%n;
    focused(choices[next]);
  });
  return {root,update(value){
    trigger.querySelector('.topic-level-value').textContent=difficultyOptions[value];
    for(const choice of choices)choice.setAttribute('aria-checked',String(choice.dataset.difficulty===value));
  }};
}

function filterToolbar(ctx) {
  const outer=h('div','topic-filters'); outer.setAttribute('aria-label','Lọc câu hỏi');
  const toggle=button('','btn mobile-filter-toggle',()=>{
    const open=outer.classList.toggle('filters-open'); toggle.setAttribute('aria-expanded',String(open));
  });
  toggle.setAttribute('aria-controls','study-filters');toggle.setAttribute('aria-expanded','false');
  toggle.innerHTML=icon('filter')+'<span>Bộ lọc trạng thái</span>';
  const bar=h('div','filter-bar');bar.id='study-filters';bar.setAttribute('role','group');bar.setAttribute('aria-label','Lọc theo trạng thái');
  const buttons=new Map();
  function change(delta) {
    Object.assign(ctx,facetState({...ctx,...delta}));
    setState({...storedState(),...facetState(ctx),search:null});
    view?.applyRows(); updateCounts();
  }
  for(const [key,label] of Object.entries(statuses)) {
    const b=button('','filter-chip',()=>change({filter:key}));
    b.dataset.filter=key;const caption=h('span','',label),num=h('span','filter-count');
    b.append(caption,num);buttons.set(key,{b,num});bar.append(b);
  }
  const right=h('div','topic-filter-controls');
  const {root:details,trigger:summary,panel,close}=makeTopicMenu('topic-extra-filters','topic-extra-options');
  summary.innerHTML=icon('filter',16)+'<span>Bộ lọc</span>'+icon('chevron-down',14);
  const checkbox=(id,title,value,onChange)=>{
    const label=h('label','topic-option'),input=document.createElement('input');input.type='checkbox';input.id=id;input.checked=value;
    input.addEventListener('change',()=>change(onChange(input.checked)));label.append(input,h('span','',title));panel.append(label);return input;
  };
  const marked=checkbox('topic-bookmarked','Chỉ câu đã lưu',ctx.bookmarkedOnly,v=>({bookmarkedOnly:v}));
  const frequent=checkbox('topic-frequent','Chỉ câu hay gặp',ctx.frequentOnly,v=>({frequentOnly:v}));
  const clear=button('Xóa bộ lọc','topic-clear',()=>{
    change(facetState());close();
  });
  panel.append(clear);
  const level=difficultyMenu(value=>change({difficulty:value}));
  const quickLabel=h('label','topic-control topic-quick');quickLabel.innerHTML=icon('search',16);
  const quick=document.createElement('input');quick.id='topic-quick-search';quick.type='search';quick.placeholder='Tìm câu hỏi…';quick.setAttribute('aria-label','Tìm trong chủ đề');quick.value=ctx.topicQuery;
  quick.addEventListener('input',()=>change({topicQuery:quick.value})); quickLabel.append(quick);
  right.append(details,level.root,quickLabel);outer.append(toggle,bar,right);
  function refresh(){
    const counts={all:0,not_started:0,learning:0,review:0,mastered:0};
    for(const it of ctx.all) if(matchesFacets(it.question,ctx)) {counts.all++;counts[itemStatus(progress,gid(it))]++;}
    for(const [key,{b,num}] of buttons){b.setAttribute('aria-pressed',String(ctx.filter===key));num.textContent=counts[key];}
    toggle.querySelector('span').textContent='Trạng thái · '+statuses[ctx.filter]+' ('+counts[ctx.filter]+')';
    const n=Number(ctx.bookmarkedOnly)+Number(ctx.frequentOnly);
    summary.querySelector('span').textContent='Bộ lọc'+(n?' ('+n+')':'');
    marked.checked=ctx.bookmarkedOnly; frequent.checked=ctx.frequentOnly; level.update(ctx.difficulty);
    if(quick.value!==ctx.topicQuery)quick.value=ctx.topicQuery;
  }
  refresh(); return {outer,refresh};
}
function headingBar(holder,ctx) {
  const {section,card,fromReview}=ctx;
  const bread=h('nav','breadcrumbs'); bread.setAttribute('aria-label','Đường dẫn');
  const group=fromReview?'Ôn tập':(card.type==='guide'?'Hướng dẫn':'Luyện phỏng vấn');
  bread.append(button('Tổng quan','back-link',goHome),h('span','','/'),h('span','',group));
  if(!fromReview)bread.append(h('span','','/'),h('span','',cleanTitle(card.title)));
  const bar=h('header','topic-header topic-hero'),identity=h('div','topic-identity'),symbol=h('span','topic-hero-icon');
  symbol.innerHTML=fromReview?icon('review',27):topicIcon(section,27);
  const copy=h('div','topic-identity-copy'),title=h('h1','topic-title',fromReview?'Câu cần ôn':cleanTitle(section.title));
  title.id='section-title'; title.tabIndex=-1;
  copy.append(title,h('span','eyebrow',fromReview?'ÔN XUYÊN CHỦ ĐỀ':group+' · '+cleanTitle(card.title)));
  identity.append(symbol,copy);
  const completion=h('div','topic-completion'),ring=h('div','topic-ring');ring.setAttribute('aria-hidden','true');
  ring.innerHTML='<svg viewBox="0 0 64 64" fill="none"><circle class="topic-ring-track" cx="32" cy="32" r="26" stroke-width="6"/><circle class="topic-ring-fill" cx="32" cy="32" r="26" pathLength="100" stroke-width="6" stroke-linecap="round" stroke-dasharray="100" stroke-dashoffset="100"/></svg>';
  const desc=h('div','topic-completion-copy'),percent=h('strong','topic-ring-value'),counts=h('p','topic-counts');
  desc.append(percent,counts);completion.append(ring,desc);
  const metrics=h('div','topic-metrics'),metricNodes={};
  for(const [key,label] of [['total',card?.type==='guide'?'Tổng số bài':'Tổng số câu'],['mastered','Đã vững'],['learning','Đang học'],['not_started','Chưa học']]) {
    const pill=h('div','topic-metric');pill.dataset.metric=key;const value=h('strong');pill.append(h('span','',label+': '),value);metrics.append(pill);metricNodes[key]=value;
  }
  const actions=h('div','topic-hero-actions');
  const next=button('','btn btn-primary',()=>{
    const last=pendingLast||saved.lastReading;
    const candidates=ctx.all.filter(it=>matchesRow(it,ctx));
    const remembered=candidates.find(it=>gid(it)===last?.id);
    const target=remembered||candidates.find(it=>itemStatus(progress,gid(it))!=='mastered')||candidates[0];
    if(!target) {announce('Không còn câu trong bộ lọc. Hãy xem tất cả.');return;}
    openItem(gid(target),{...facetState(ctx),fromReview,heading:remembered?last.heading:''});
  });
  next.id='topic-continue';next.innerHTML=icon('arrow-right',18)+'<span>Tiếp tục ôn tập</span>';actions.append(next);
  if(card?.type!=='guide'){
    const flash=button('Ôn Flashcard','btn topic-secondary',()=>openCards(fromReview?'review':'topic'));
    flash.id='topic-flashcards';actions.append(flash);
  }
  bar.append(identity,completion,metrics,actions);holder.append(bread,bar);
  function refresh() {
    const n=fromReview?totals.practice:totals.sections[section.id];
    const value=n.total?Math.round(100*n.reviewed/n.total):0;
    ring.querySelector('.topic-ring-fill').style.strokeDashoffset=100-value;
    percent.textContent=value+'% Hoàn thành';
    counts.textContent=n.reviewed+' / '+n.total+' đã ôn · '+n.mastered+' đã vững';
    for(const [key,node] of Object.entries(metricNodes))node.textContent=n[key];
    next.disabled=!ctx.all.some(it=>matchesRow(it,ctx));
  }
  refresh();return {counts,refresh};
}
function contextFor(st) {
  const q=index.entries.get(route.id);
  const ctx=route.kind==='topic'?index.topics.get(route.id):q;
  const fromReview=route.kind==='review'||(!!q&&!!st.fromReview);
  const section=ctx?.section,card=ctx?.card;
  return {section,card,fromReview,...facetState(st),filter:fromReview?'review':studyFilter(st.filter),
    all:fromReview?index.practice:(entriesForTopic.get(section?.id)||[])};
}
function showAll(ctx) {
  const sectionId=ctx.section?.id || firstTopic;
  // A review queue contains multiple topics; use the current question's own topic.
  go('topic',sectionId,{filter:'all',row:route.kind==='question'?route.id:null});
}
function endNotice(ctx) {
  const box=h('div','empty-state');box.setAttribute('role','status');
  box.append(h('strong','','Đã hết câu trong bộ lọc'),button('Xem tất cả','btn',()=>showAll(ctx)));
  return box;
}
function nextItem(id,ctx,focusMode) {
  const target=nextInOrder(ctx.all,id,it=>matchesRow(it,ctx));
  if(target) openItem(gid(target),{...facetState(ctx),focused:focusMode,fromReview:ctx.fromReview});
  else {
    const end=view?.end;
    if(end){end.hidden=false;end.scrollIntoView({block:'nearest'});focused(end.querySelector('button'));}
  }
}
function updateCounts() {view?.hero?.refresh();view?.refreshFilters?.();}
function renderStudy(st,options,mySeq) {
  const active=route.kind==='question'?route.id:null;
  const ctx=contextFor(st),solo=!!active&&(small.matches||st.focusMode);
  const sectionName=ctx.section?cleanTitle(ctx.section.title):'Câu cần ôn';
  const holder=h('section',solo?'study-page focus-page':'study-page');
  const list=h('div','question-list');list.id='question-list';
  let hero=null, filters=null;
  if (!solo) {
    hero=headingBar(holder,ctx);
    if(!ctx.fromReview){filters=filterToolbar(ctx);holder.append(filters.outer);}
  } else {
    const back=button('','back-link',backToList);
    back.innerHTML=icon('arrow-left')+'<span>Danh sách</span>';
    const top=h('div','breadcrumbs focus-crumb');
    const entry=index.entries.get(active);
    top.append(back,h('span','','/'),h('span','',sectionName),h('span','reader-position',(entry.card.type==='guide'?'Bài ':'Câu ')+entry.question.index+' / '+entry.section.questions.length));
    holder.append(top);
  }
  const empty=endNotice(ctx);
  empty.hidden=true;
  holder.append(list,empty);main.append(holder);
  const end=endNotice(ctx);end.hidden=true;holder.append(end);
  const cards=new Map(), rows=new Map(); const current={ctx,solo,hero,refreshFilters:filters?.refresh,cards,end,empty,list,holder};
  view=current;
  function make(it) {
    const {question}=it,id=question.id,wrap=h('div','study-row');wrap.id='question-'+id;wrap.dataset.row=id;
    list.append(wrap);
    const card=createQuestionCard(wrap,question,progress[id] || {status:'not_started'},{
      bookmarked:isBookmarked(question),onBookmark:(_id,value)=>setBookmarked(id,value),
      onToggle:(_id,opening)=> opening?openItem(id,{...facetState(ctx),fromReview:ctx.fromReview}, {row:id}):backToList(),
      onEdit:async()=>{
        const {openAnswerEditor}=await import('./components/answer-editor.js');
        if(view!==current) return;
        openAnswerEditor({question});
      },
      onFocus:()=>{
        const last=pendingLast||saved.lastReading;
        openItem(id,{...facetState(ctx),focused:true,fromReview:ctx.fromReview,heading:last?.id===id?last.heading:''});
      },
      onStatusChange:(_id,status)=>{
        if(status==='all'||!Object.hasOwn(statuses,status))return;
        if(!storage.setProgress(id,{status})) announce('Không thể lưu trạng thái trong trình duyệt này.');
        else announce('Đã đánh dấu: '+statuses[status]);
      },
      onNext:()=>nextItem(id,ctx,solo),onShowAll:()=>showAll(ctx),onBack:backToList,
      onHeading:(_id,heading)=>{if(mySeq===seq&&active===id) record(id,heading,true);},
      isGuide:it.card.type==='guide',focused:solo,endOfList:false
    });
    cards.set(id,card);rows.set(id,wrap);return {card,wrap};
  }
  function included(it) { return matchesRow(it,ctx); }
  // The selected article stays mounted when its new status no longer matches the list.
  current.applyRows=()=>{
    if(solo) return;
    let visible=0;
    for(const it of ctx.all) {
      const id=gid(it),show=included(it)||id===active;
      let wrap=rows.get(id);
      if(show&&!wrap) { const made=make(it);wrap=made.wrap; }
      if(wrap) {wrap.hidden=!show;if(show)visible++;}
    }
    // If a cross-topic grade added a row while the queue was open, restore canonical order.
    const expected=ctx.all.map(gid).filter(id=>cards.has(id));
    if([...list.children].some((n,i)=>n.dataset.row!==expected[i])) for(const id of expected) list.append(document.getElementById('question-'+id));
    empty.hidden=visible>0;
    current.hero?.refresh();
  };
  if(solo) make(index.entries.get(active));
  else current.applyRows();
  updateCounts();
  const activeCard=cards.get(active);
  const restore=options.restore;
  if(activeCard) {
    record(active,st.heading || (restore&&saved.lastReading?.id===active?saved.lastReading.heading:'') || '');
    const jump=restore && st.scroll!=null ? {} : {heading:st.heading, query:st.query,matchIn:st.matchIn};
    if(!restore) {
      focused(activeCard.header);
      if(!jump.heading&&!jump.query) activeCard.header?.scrollIntoView({block:'nearest'});
    }
    const ready=activeCard.expand(jump);
    Promise.resolve(ready).then(()=>{
      if(mySeq!==seq) return;
      if(restore&&st.scroll!=null) {
        const disclosure=activeCard.el.querySelector('.reader-detail-toggle');
        if(st.detailsOpen && disclosure && !disclosure.hidden && disclosure.getAttribute('aria-expanded')!=='true') disclosure.click();
        main.scrollTop=st.scroll;
      }
      if(restore&&!st.search) focused(activeCard.header);
    }).catch(()=>{if(mySeq===seq)announce('Không thể hiển thị đáp án.');});
  } else {
    const row=cards.get(st.row)?.header;
    if((restore||st.row)&&st.scroll!=null) main.scrollTop=st.scroll;
    if(row&&row.getClientRects().length) {focused(row);if(st.scroll==null)row.scrollIntoView({block:'nearest'});}
    else if(!options.initial) focused($('section-title'));
  }
}
function render(options={}) {
  ++seq;clearTimeout(scrollTimer);flushReading();
  activeHref=location.href;route=parseRoute(location.hash,index);
  const st=storedState();
  closeDrawer();dispose();main.scrollTop=0;
  const id=currentSectionId();
  sidebar.update(progress,id);
  const top=$('mobile-context'); if(top)top.textContent=id?cleanTitle(index.topics.get(id).section.title):'Java Prep';
  document.title=(route.kind==='question'?index.entries.get(route.id).question.text:route.kind==='review'?'Câu cần ôn':id?cleanTitle(index.topics.get(id).section.title):'Tổng quan')+' · Senior BE Interview Prep';
  if(route.kind==='home'){
    overview();
    if(options.restore&&st.scroll!=null) main.scrollTop=st.scroll;
    if(!options.initial&&!options.restore){const heading=main.querySelector('h1');if(heading){heading.tabIndex=-1;focused(heading);}}
  } else renderStudy(st,options,seq);
  if(options.restore&&st.search) {const ui=st.search;setState({...st,search:null});search.open(ui);}
}
main.addEventListener('scroll',()=>{
  clearTimeout(scrollTimer);const at=seq;
  scrollTimer=setTimeout(()=>{if(at===seq)saveView();},150);
},{passive:true});
window.addEventListener('popstate',()=>{
  search.close?.(); render({restore:true});
});
window.addEventListener('hashchange',()=>{if(activeHref!==location.href)render();});
window.addEventListener('pagehide',()=>{flushReading(); saveView();});
window.addEventListener('study:notice',e=>announce(e.detail));
window.addEventListener('study:progress',e=>{
  const {id,progress:changed}=e.detail;
  progress=e.detail.allProgress || {...progress,[id]:changed};
  totals=summarizeProgress(data,progress);
  sidebar.update(progress,currentSectionId());
  if(route.kind==='home') overview();
  else {view?.cards?.get(id)?.update(changed);view?.applyRows();updateCounts();}
});
window.addEventListener('study:answer',e=>view?.cards?.get(e.detail.id)?.refreshAnswer(e.detail.markdown));
window.addEventListener('storage',e=>{
  if(e.key==='interview_prep_settings'||e.key===null){
    const value=storage.getSettings().bookmarks;
    bookmarks=value&&typeof value==='object'?value:{};
    for(const [id,c] of view?.cards||[])c.setBookmarked(isBookmarked(index.entries.get(id).question));
    view?.applyRows(); updateCounts();
  }
  if(e.key==='interview_prep_progress'||e.key===null){
    progress=storage.getAllProgress();totals=summarizeProgress(data,progress);
    sidebar.update(progress,currentSectionId());
    if(route.kind==='home')overview();
    else {for(const [id,c] of view?.cards || []) c.update(progress[id] || {status:'not_started'});view?.applyRows();updateCounts();}
  }
  if(e.key==='interview_prep_answers'&&route.kind==='question')view?.cards?.get(route.id)?.refreshAnswer();
});
applyTheme();syncDrawer();render({initial:true,restore:performance.getEntriesByType('navigation')[0]?.type==='reload'});
