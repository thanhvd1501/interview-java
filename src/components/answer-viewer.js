import {findSearchRange} from '../utils/search-text.js';
import '../styles/reader.css';

const node = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};
const button = (cls,text) => { const n=node('button',cls,text); n.type='button'; return n; };
const folded = s => (s || '').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/đ/g,'d');
const plainTitle = s => folded(s).replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const headingElements = root => [...root.querySelectorAll('h1,h2,h3,h4,h5,h6')];
let serial = 0;
function markMatch(block, query) {
  const walker = document.createTreeWalker(block,NodeFilter.SHOW_TEXT,{
    acceptNode(n) {return n.parentElement.closest('button,summary,svg,.katex-mathml,.reader-announcement') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;}
  });
  const nodes = [];
  let value='', n;
  while ((n=walker.nextNode())) { nodes.push([n,value.length]); value+=n.data; }
  const range = findSearchRange(value,query);
  if (!range) return null;
  const [start,end] = range;
  let first;
  for (const [part,offset] of nodes) {
    const lo=Math.max(0,start-offset), hi=Math.min(part.length,end-offset);
    if (hi<=lo) continue;
    const target=part.splitText(lo); target.splitText(hi-lo);
    const mark=node('mark','reader-match'); target.replaceWith(mark); mark.append(target); first ||= mark;
  }
  return first;
}
function showZoom(figure,trigger) {
  const picture=figure.querySelector('.reader-diagram-image');
  const svg=picture.querySelector('svg'); if (!svg) return;
  const dialog=node('dialog','reader-zoom'), title=node('h2','','Sơ đồ phóng to');
  title.id='reader-zoom-title-'+(++serial); dialog.setAttribute('aria-labelledby',title.id);
  const header=node('div','reader-zoom-header'), close=button('reader-ctl','Đóng');
  const viewport=node('div','reader-zoom-body'); viewport.tabIndex=0;
  const held=picture.getBoundingClientRect().height; picture.style.minHeight=held+'px';
  header.append(title,close); viewport.append(svg); dialog.append(header,viewport); document.body.append(dialog);
  close.onclick=()=>dialog.close();
  dialog.onclick=e=>{ if(e.target===dialog) dialog.close(); };
  dialog.addEventListener('close',()=>{
    if (picture.isConnected && !picture.firstElementChild) picture.append(svg);
    picture.style.minHeight=''; dialog.remove(); if (trigger.isConnected) trigger.focus({preventScroll:true});
  },{once:true});
  dialog.showModal(); close.focus();
}
async function copyCode(pre) {
  const text=pre?.textContent??'';
  if (navigator.clipboard?.writeText) { try { await navigator.clipboard.writeText(text); return true; } catch { /* fallback */ } }
  const range=document.createRange(), selection=getSelection();
  range.selectNodeContents(pre); selection.removeAllRanges(); selection.addRange(range);
  const ok=document.execCommand('copy'); if(ok) selection.removeAllRanges(); return ok;
}

/**
 * Mount once to a connected host. .ready signals text layout, not optional diagrams.
 * Summary headings are detected from parsed headings (never from a fenced code block).
 * Heading keys use original source order + title, stable across responsive layouts.
 */
export function createAnswerViewer(container,markdown,options={}) {
  const root=node('div','study-reader'+(options.focusMode?' is-focused':''));
  const outline=node('details','reader-outline');
  outline.append(node('summary','','Mục lục'));
  const nav=node('nav'); nav.setAttribute('aria-label','Mục lục bài đọc'); outline.append(nav);
  const article=node('div','reader-reading'), summary=node('div','markdown-body reader-summary');
  const detail=node('div','markdown-body reader-detail'), toggle=button('reader-ctl reader-detail-toggle','Xem chi tiết');
  detail.id='reader-detail-'+(++serial); toggle.setAttribute('aria-controls',detail.id);
  const live=node('span','reader-announcement'); live.setAttribute('aria-live','polite');
  article.append(summary,toggle,detail); root.append(article,outline,live); container.append(root);
  const life=new AbortController(), signal=life.signal;
  let revision=0, revealVersion=0, markdownAPI, entries=[], frame=0, lastHeading='', follow=false;
  let hasDetails=false, ready, queuedTheme=false;
  function visible(){return root.isConnected && !root.closest('[hidden]') && !signal.aborted;}
  function setDetails(open) {
    detail.hidden=!open;
    toggle.textContent=open?'Thu gọn chi tiết':'Xem chi tiết';
    toggle.setAttribute('aria-expanded',String(open));
    if(open && visible()) void markdownAPI?.initMermaidDiagrams(detail);
  }
  let explicitAnchor=null;
  function go(el, highlight=false) {
    if (!el || !visible()) return;
    if (detail.contains(el)) setDetails(true);
    if (options.followFocus !== false) {
      if (!el.hasAttribute('tabindex')) el.tabIndex=-1;
      el.focus({preventScroll:true});
    }
    el.scrollIntoView({block:highlight?'center':'start',inline:'nearest',behavior:'instant'});
    // At a short final section the viewport may not physically align its heading
    // with the top. Persist the TOC/search target, not the preceding visible H2.
    const selected=entries.includes(el)?el:entries.filter(h=>h.compareDocumentPosition(el)&Node.DOCUMENT_POSITION_FOLLOWING).at(-1);
    const scrollOwner=root.closest('#main-content') || document.scrollingElement;
    if(selected && scrollOwner) {
      explicitAnchor={top:scrollOwner.scrollTop,owner:scrollOwner};
      lastHeading=selected.dataset.readerKey; options.onHeading?.(lastHeading);
    } else track();
  }
  function track() {
    if(explicitAnchor && Math.abs(explicitAnchor.owner.scrollTop-explicitAnchor.top)<2) return;
    explicitAnchor=null;
    if (!options.onHeading || !visible() || !follow) return;
    const list=entries.filter(h=>!h.closest('[hidden]'));
    const threshold=parseFloat(getComputedStyle(root).getPropertyValue('--reader-track-offset'))||125;
    let current=list[0];
    for(const h of list){ if(h.getBoundingClientRect().top<=threshold) current=h; else break; }
    const key=current?.dataset.readerKey || '';
    if(key && key!==lastHeading){lastHeading=key;options.onHeading(key);}
  }
  function queueTrack(){ if(frame || !follow || !visible()) return; frame=requestAnimationFrame(()=>{frame=0;track();}); }
  if(options.onHeading) {
    document.addEventListener('scroll',queueTrack,{signal,capture:true,passive:true});
    window.addEventListener('resize',queueTrack,{signal,passive:true});
  }
  const observe = new MutationObserver(()=>{
    if(!visible() || queuedTheme) return;
    queuedTheme=true;
    requestAnimationFrame(()=>{queuedTheme=false;if(visible())void markdownAPI?.initMermaidDiagrams(root);});
  });
  observe.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  root.addEventListener('click',async e=>{
    const ctl=e.target.closest('button'); if(!ctl || !root.contains(ctl))return;
    if(ctl.matches('[data-reader-copy]')){
      try{
        const ok=await copyCode(ctl.closest('.reader-code').querySelector('pre code'));
        live.textContent=ok?'Đã sao chép mã.':'Chưa sao chép được. Hãy sao chép vùng mã đã chọn.';
        ctl.textContent=ok?'Đã sao chép':'Sao chép';
      }catch{live.textContent='Không thể sao chép mã.';}
    }else if(ctl.matches('[data-reader-zoom]')){showZoom(ctl.closest('.reader-diagram'),ctl);}
    else if(ctl===toggle)setDetails(detail.hidden);
    else if(ctl.dataset.outlineKey){
      const h=entries.find(x=>x.dataset.readerKey===ctl.dataset.outlineKey);
      if(matchMedia('(max-width:1199px)').matches)outline.open=false;
      go(h);
    }
  },{signal});
  async function build(raw,keep=false) {
    const wasOpen=keep && hasDetails && !detail.hidden, wasToc=outline.open;
    // Preserve the active section when a local edit replaces the open text (or live preview).
    const inView=keep ? entries.filter(h=>!h.closest('[hidden]')).findLast(h=>h.getBoundingClientRect().top<125) : null;
    const anchor=inView?.dataset.readerKey, anchorTop=inView?.getBoundingClientRect().top;
    const version=++revision; ++revealVersion; follow=false;
    root.setAttribute('aria-busy','true');
    try{
      markdownAPI ||= await import('../utils/markdown-parser.js');
      const html=await markdownAPI.renderMarkdown(raw);
      if(version!==revision || signal.aborted) return;
      const template=document.createElement('template'); template.innerHTML=html;
      const frag=template.content;
      const first=frag.querySelector('h1');
      if(first && options.title && plainTitle(first.textContent)===plainTitle(options.title)) first.remove();
      const top=[...frag.children];
      const idx=options.full?-1:top.findIndex(n=>n.tagName==='H2' && /\btom\s+tat\b/i.test(folded(n.textContent)));
      let end=idx+1; while(end<top.length && top[end].tagName!=='H2')end++;
      // Set keys before moving the summary to the front, so a saved anchor works in full and short views.
      const headingList=headingElements(frag), occurrence=new Map();
      for(const h of headingList){
        const base=plainTitle(h.textContent).slice(0,160)||'muc';
        const count=(occurrence.get(base)||0)+1; occurrence.set(base,count);
        h.dataset.readerKey=base+'~'+count; h.tabIndex=-1;
      }
      for(const table of frag.querySelectorAll('table')) {
        const wrap=node('div','reader-table'); wrap.tabIndex=0; wrap.setAttribute('role','region');wrap.setAttribute('aria-label','Bảng trong đáp án');
        table.replaceWith(wrap);wrap.append(table);
      }
      summary.replaceChildren();detail.replaceChildren();nav.replaceChildren();
      if(idx<0) summary.append(frag);
      else {
        // Include the whitespace-independent block sequence up to (but not including) the next H2.
        const blocks=[...frag.children];
        for(const [i,el] of blocks.entries()){(i>=idx && i<end?summary:detail).append(el);}
        summary.firstElementChild.classList.add('reader-summary-title');
        summary.firstElementChild.textContent='Tóm tắt 30 giây';
      }
      if(!summary.textContent.trim() && !summary.children.length)summary.append(node('p','reader-empty','Bản đáp án này chưa có nội dung.'));
      entries=headingElements(article);
      hasDetails=idx>=0 && Boolean(detail.children.length);
      toggle.hidden=!hasDetails; setDetails(Boolean(wasOpen && hasDetails));
      outline.hidden=!options.focusMode || entries.length<2;
      outline.open=keep?wasToc:(options.focusMode && matchMedia('(min-width:1200px)').matches);
      for(const h of entries) {
        const btn=button('reader-toc-link',h.textContent);btn.dataset.outlineKey=h.dataset.readerKey;
        btn.dataset.depth=h.tagName[1]; nav.append(btn);
      }
      root.removeAttribute('aria-busy'); follow=true;
      if(anchor && visible()) {
        const restored=entries.find(h=>h.dataset.readerKey===anchor && !h.closest('[hidden]'));
        if(restored){
          let scroller=root.parentElement;
          while(scroller && !/(auto|scroll)/.test(getComputedStyle(scroller).overflowY))scroller=scroller.parentElement;
          if(scroller)scroller.scrollTop+=restored.getBoundingClientRect().top-anchorTop;
        }
      }
      if(visible()) void markdownAPI.initMermaidDiagrams(summary);
    }catch(err){
      if(version!==revision || signal.aborted) return;
      root.removeAttribute('aria-busy'); throw err;
    }
  }
  async function reveal({heading,query,matchIn}={}) {
    const rev=revision, ticket=++revealVersion;
    await ready;
    if(rev!==revision || ticket!==revealVersion || !visible())return false;
    root.querySelectorAll('mark.reader-match').forEach(m=>m.replaceWith(...m.childNodes));
    if(query && matchIn!=='question'){
      const blocks=[...article.querySelectorAll('p,li,th,td,h1,h2,h3,h4,h5,h6,pre,blockquote')];
      for (const block of blocks) {
        if (block.closest('.reader-diagram-image')) continue;
        const mark=markMatch(block,query);
        if(mark){
          for(let p=mark.parentElement;p && p!==article;p=p.parentElement){if(p.tagName==='DETAILS')p.open=true;}
          go(mark,true); return true;
        }
      }
      // Cross-block matches are possible in the plain text index; never leave details hidden then.
      if(hasDetails)setDetails(true);
    }
    if(heading){ const h=entries.find(x=>x.dataset.readerKey===heading); if(h){go(h);return true;} }
    return false;
  }
  ready=build(markdown);
  return {el:root,get ready(){return ready;},reveal,
    update(value){ready=build(value,true); return ready;},
    expand(){root.hidden=false; void markdownAPI?.initMermaidDiagrams(root);},
    collapse(){root.hidden=true;},
    destroy(){++revision;++revealVersion; life.abort(); observe.disconnect();cancelAnimationFrame(frame);root.remove();}};
}
