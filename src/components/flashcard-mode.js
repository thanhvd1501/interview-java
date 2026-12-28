import { storage } from '../utils/storage.js';
import { createAnswerViewer } from './answer-viewer.js';
import { openDialog, el, button } from './dialog.js';

const ratings = [
  {label:'Chưa nhớ',result:'Đang học',status:'learning'},
  {label:'Khó',result:'Cần ôn',status:'review'},
  {label:'Nhớ được',result:'Cần ôn',status:'review'},
  {label:'Dễ',result:'Đã vững',status:'mastered'}
];

export function chooseDeck(pool, limit, random = Math.random) {
  const unique = [...new Map(pool.map(q=>[q.id,q])).values()];
  // Partial Fisher–Yates: uniform sample, including when the pool is smaller than requested.
  const n = Math.min(limit, unique.length);
  for (let i=0; i<n; i++) {
    const j = i + Math.floor(random() * (unique.length-i));
    [unique[i],unique[j]] = [unique[j],unique[i]];
  }
  return unique.slice(0,n);
}

export function openFlashcards({data, sectionId, scope = sectionId ? 'topic' : 'all', trigger}) {
  const sections = data.cards.filter(c=>c.type !== 'guide').flatMap(c=>c.sections);
  const all = sections.flatMap(s=>s.questions);
  const topic = sections.find(s=>s.id === sectionId);
  const dialog = openDialog({title:'Ôn bằng thẻ',className:'flash-dialog',trigger,onClosed:()=>{generation++;viewer?.destroy();}});
  let deck=[], marks=[], slot=0, generation=0, phase='setup', viewer=null, cachedGrades=[];
  function clear() {
    ++generation;
    viewer?.destroy();
    viewer=null;
    dialog.body.replaceChildren();
    dialog.body.scrollTop=0;
  }
  function config() {
    clear(); phase='setup';
    const progress = storage.getAllProgress();
    const pools = {all,topic:topic?.questions || [],review:all.filter(q=>progress[q.id]?.status === 'review')};
    if (!pools[scope]?.length) scope = scope === 'review' ? 'review' : 'all';
    const intro=el('p','tool-lead','Chọn phạm vi và số câu cho phiên ôn. Mỗi thẻ chỉ xuất hiện một lần trong phiên.');
    const selector=el('select','tool-input');
    const opts=[['all','Toàn bộ câu hỏi'],['topic','Chủ đề hiện tại'],['review','Câu cần ôn']];
    for(const [value,label] of opts){
      const o=el('option','',label+' ('+pools[value].length+')');o.value=value;o.disabled=(value==='topic' && !topic);selector.append(o);
    }
    selector.value=scope;
    const wrap=el('label','tool-field','Phạm vi');wrap.append(selector);
    const sizes=el('fieldset','tool-choices');
    sizes.append(el('legend','','Số câu ngẫu nhiên'));
    const sizeGroup=el('div','tool-inline');
    for(const count of [10,20]){
      const lab=el('label','tool-choice');const r=el('input');r.type='radio';r.name='flash-count';r.value=count;r.checked=count===10;lab.append(r,document.createTextNode(count+' câu'));sizeGroup.append(lab);
    }
    sizes.append(sizeGroup);
    const note=el('p','tool-muted');
    const start=button('Bắt đầu ôn',()=>{scope=selector.value;startSession(chooseDeck(pools[scope],Number(sizes.querySelector(':checked').value)));},'tool-primary');
    const refresh=()=>{const available=pools[selector.value].length;const n=Math.min(available,Number(sizes.querySelector(':checked').value));start.disabled=!n;note.textContent=n?'Phiên này gồm '+n+' câu.':'Chưa có câu phù hợp. Hãy chọn phạm vi khác.';};
    selector.addEventListener('change',refresh);sizes.addEventListener('change',refresh);refresh();
    dialog.body.append(intro,wrap,sizes,note,start);
  }
  function startSession(questions) {
    if (!questions.length) return;
    marks=[];deck=questions;slot=0;showQuestion();
  }
  function showQuestion() {
    clear();phase='front';cachedGrades=[];
    const q=deck[slot];
    const count=el('p','tool-eyebrow','THẺ '+(slot+1)+' / '+deck.length);
    const meter=el('progress','tool-meter');meter.max=deck.length;meter.value=slot;meter.setAttribute('aria-label','Số thẻ đã chấm');
    const title=el('h3','flash-question',q.text);title.tabIndex=-1;
    const reveal=button('Hiện đáp án',()=>showAnswer(),'tool-primary');
    const hint=el('p','tool-muted','Nhấn Space để hiện đáp án. Sau đó dùng phím 1–4 để tự chấm.');
    dialog.body.append(count,meter,title,hint,reveal);
    title.focus({preventScroll:true});
  }
  async function showAnswer() {
    if (phase !== 'front' && phase !== 'error') return;
    clear();phase='loading';
    const token=generation,q=deck[slot];
    const eyebrow=el('p','tool-eyebrow','ĐÁP ÁN · '+(slot+1)+' / '+deck.length);
    const title=el('h3','flash-question',q.text);title.tabIndex=-1;
    const host=el('div','tool-reader');
    const status=el('p','tool-muted','Đang tải đáp án…');status.setAttribute('role','status');host.append(status);
    const controls=el('div','flash-ratings');
    cachedGrades=ratings.map((r,i)=>{
      const b=button('',()=>grade(i),'grade-button');
      const word=el('span','grade-label',(i+1)+' · '+r.label), result=el('small','',r.result);
      b.append(word,result);b.disabled=true;controls.append(b);return b;
    });
    dialog.body.append(eyebrow,title,host,controls);
    title.focus({preventScroll:true});
    try {
      const markdown=await storage.getAnswer(q.id);
      if(token!==generation || !dialog.element.open) return;
      if(typeof markdown !== 'string' || !markdown.trim()) throw new Error('unavailable');
      host.replaceChildren();
      viewer=createAnswerViewer(host,markdown,{title:q.text,full:false});
      await viewer.ready;
      if(token!==generation || !dialog.element.open) return;
      phase='back';cachedGrades.forEach(b=>b.disabled=false);dialog.announce('Đáp án đã sẵn sàng. Có thể tự chấm.');
    } catch {
      if(token!==generation || !dialog.element.open) return;
      viewer?.destroy();viewer=null;phase='error';
      host.replaceChildren(el('p','tool-error','Chưa tải được đáp án. Lần thử này chưa được tính.'),button('Thử tải lại',showAnswer));
    }
  }
  function grade(i) {
    if (phase !== 'back' || !ratings[i]) return;
    phase='grading';const q=deck[slot],r=ratings[i];
    if (!storage.setProgress(q.id,{status:r.status})) {
      phase='back';
      let err=dialog.body.querySelector('.tool-error');
      if (!err) {err=el('p','tool-error');err.setAttribute('role','alert');dialog.body.append(err);}
      err.textContent='Không thể lưu kết quả trên trình duyệt này. Thẻ chưa được chấm; hãy thử lại.';
      return;
    }
    marks.push({q,rating:i});
    dialog.announce('Đã chấm '+r.label+' · '+r.result+'.');
    if (++slot === deck.length) finish(); else showQuestion();
  }
  function finish() {
    clear();phase='done';
    const h=el('h3','flash-question','Đã hoàn thành phiên ôn');h.tabIndex=-1;
    const recap=el('div','tool-stat-grid');
    for(const [i,r] of ratings.entries()){
      const n=el('div','tool-stat');n.append(el('strong','',marks.filter(m=>m.rating===i).length),el('span','',r.label));recap.append(n);
    }
    dialog.body.append(el('p','tool-eyebrow','TỔNG KẾT'),h,el('p','tool-lead','Đã chấm '+marks.length+' / '+deck.length+' thẻ.'),recap);
    const missed=marks.filter(m=>m.rating===0).map(m=>m.q);
    const again=button('Ôn lại câu chưa nhớ ('+missed.length+')',()=>startSession(missed),'tool-primary');again.disabled=!missed.length;
    const actions=el('div','tool-actions');actions.append(again,button('Chọn phiên mới',config),button('Xong',dialog.close));dialog.body.append(actions);h.focus({preventScroll:true});
  }
  dialog.element.addEventListener('keydown',e=>{
    if(!dialog.isTop() || e.repeat || e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input,textarea,select,[contenteditable="true"]')) return;
    if(e.code==='Space' && (phase==='front') && (!e.target.closest('button') || e.target.classList.contains('tool-primary'))){e.preventDefault();showAnswer();}
    const i=['1','2','3','4'].indexOf(e.key);
    if(phase==='back' && i>=0){e.preventDefault();grade(i);}
  });
  config();return dialog;
}
