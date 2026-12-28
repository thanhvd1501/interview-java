// node scripts/tests/redesign-smoke.mjs [dist] [base]; run against a production build.
import assert from 'node:assert/strict';
import { mkdir,writeFile } from 'node:fs/promises';
import {launch,sleep} from './browser.mjs';
const dir='docs/redesign-qa'; await mkdir(dir,{recursive:true});
const b=await launch(process.argv[2]||'dist',process.argv[3]||'/cv/'), {evaluate:E,wait:W,click:C,key:K}=b;
const out={browser:b.version,passed:[],viewport:{},readyMs:[],openTextMs:[],searchTitleMs:[],searchAnswerMs:[]};
const $=s=>'document.querySelector('+JSON.stringify(s)+')', has=s=>W($(s)), txt=s=>E($(s)+'.innerText'), gone=s=>W('!'+$(s));
const pass=x=>{out.passed.push(x);console.log('PASS '+x)};
const visible=s=>E('Boolean('+$(s)+'?.getClientRects().length)');
const snap=async name=>writeFile(dir+'/'+name+'.png',await b.screenshot());
const sel=async(s,val)=>E(`(()=>{const e=${$(s)};e.value=${JSON.stringify(val)};e.dispatchEvent(new Event('change',{bubbles:true}))})()`);
const button=async(parent,t)=>{const sel=await E(`(()=>{const matches=[...document.querySelectorAll(${JSON.stringify(parent+' button')})].filter(b=>b.textContent.trim()===${JSON.stringify(t)}&&b.getClientRects().length);if(matches.length!==1)throw Error('Expected 1 "'+${JSON.stringify(t)}+'" in '+${JSON.stringify(parent)}+'; got '+matches.length); matches[0].dataset.qaAction='next';return '[data-qa-action="next"]'})()`);await C(sel);await E("document.querySelector('[data-qa-action=next]')?.removeAttribute('data-qa-action')")};
const input=async(s,value)=>E(`(()=>{const e=${$(s)};e.value=${JSON.stringify(value)};e.dispatchEvent(new Event('input',{bubbles:true}));})()`);
const update=(name,v)=>E(`localStorage.setItem(${JSON.stringify('interview_prep_'+name)},${JSON.stringify(JSON.stringify(v))})`);
const stored=name=>E(`JSON.parse(localStorage.getItem(${JSON.stringify('interview_prep_'+name)})||'{}')`);
const clear=()=>E("for(const k of Object.keys(localStorage))if(k.startsWith('interview_prep_'))localStorage.removeItem(k);sessionStorage.clear()");
const article='.study-question.is-open', summary=article+' .reader-summary', readOk=()=>W($(summary)+'?.textContent.trim().length>20',10000);
const searchBox="dialog[open] input[role=combobox]", opt="dialog[open] [role=option]",trigger="#search-container button";
const search=async q=>{await C(trigger);await has(searchBox);await input(searchBox,q)};
const activeId=()=>E($(article)+'?.dataset.questionId');
const pause=()=>sleep(200);
const clean=async(route='')=>{await b.navigate();await clear();await b.navigate(route);await has('#search-container button')};
try{
  await b.navigate();await clear();
  for(const width of [320,390,768,1024,1440]) {
    await b.size(width,width<600?844:900);await b.navigate();await has('.chapter-primary');await pause();
    const v=await E(`(()=>{let trigger=document.querySelector('#search-container button'),rect=trigger.getBoundingClientRect(),mid=document.elementFromPoint(Math.min(innerWidth-4,innerWidth*.55),Math.min(innerHeight-10,240));return {viewport:innerWidth,document:document.documentElement.scrollWidth,searchVisible:rect.width>0&&rect.right<=innerWidth+1&&!trigger.closest('[inert]'),drawerOverPage:!!mid?.closest('aside'),sidebar:document.querySelector('#sidebar').getBoundingClientRect().right}})()`);
    assert(v.document<=width+1&&v.searchVisible&&!v.drawerOverPage,JSON.stringify(v));out.viewport[width]=v;
    if(width===390||width===1440)await snap('after-'+width);
  }
  pass('First visit: 320,390,768,1024,1440; search on screen, drawer closed, no page overflow');
  // Emulate 200% text scaling rather than claiming an OS/browser zoom test.
  await E("document.documentElement.style.fontSize='200%'");await pause();
  assert(await visible(trigger));await E("document.documentElement.style.removeProperty('font-size')");
  await C('#theme-toggle');await W("document.documentElement.dataset.theme==='dark'");await pause();await snap('after-dark-1440');await C('#theme-toggle');
  const fixture=Object.fromEntries(['learning','learning','review','review','review','mastered'].map((status,i)=>['c1_s1_q'+(i+1),{status,reviewCount:1}])); fixture.c3_s1_q1={status:'mastered',reviewCount:1};
  await update('progress',fixture);await b.navigate();await has('.is-reviewed');
  assert.match(await txt('.is-reviewed'),/6\s*\/\s*924/);assert.match(await txt('.is-mastered'),/1\s*\/\s*924/);
  await C('#stats-btn');await has('dialog.progress-dialog');assert.match(await txt('dialog.progress-dialog'),/1\s*\/\s*14 đã ôn.+1 đã vững/is);await K('Escape');await gone('dialog[open]');
  pass('Legacy progress preserved on reload: 6/924 reviewed, 1/924 mastered; guide 1/14 tracked separately');
  // Open from the first-use main CTA, not by invoking a component or module.
  await C('.chapter-primary');await readOk();assert.equal(await activeId(),'c1_s1_q1');
  await C(article+' .reader-detail-toggle');await W($(article+' .reader-detail-toggle')+'.ariaExpanded==="true"');
  assert(await has(article+' .reader-code pre'));await W($(article+' .reader-detail')+'.textContent.length>200');
  await C('#theme-toggle');await W("document.documentElement.dataset.theme==='dark'");await readOk();
  await sleep(260);await snap('after-reader-1440');await C('#theme-toggle');
  const needle='hoàng hôn kiểm thử kiến trúc ợ',folded='hoang hon kiem thu kien truc o';
  await button(article+' .question-reader-tools','Chỉnh sửa');await has('.editor-textarea');
  const orig=await E($('.editor-textarea')+'.value');await input('.editor-textarea',orig+'\n\n## Dấu trang thử\n\n'+needle);
  await K('Escape');await has('.confirm-dialog[open]');await button('.confirm-dialog','Tiếp tục sửa');await gone('.confirm-dialog');
  await E("window.realSet=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='interview_prep_answers')throw new DOMException('Synthetic quota','QuotaExceededError');return window.realSet.call(this,k,v)}");
  await button('.editor-dialog','Lưu đáp án');await has('.editor-dialog .tool-error'); assert((await E($('.editor-textarea')+'.value')).includes(needle));assert(!Object.hasOwn(await stored('answers'),'c1_s1_q1'));
  await E("Storage.prototype.setItem=window.realSet");await button('.editor-dialog','Thử lưu lại');await gone('.editor-dialog');
  await W($(article+'.is-open .reader-detail')+'?.textContent.includes('+JSON.stringify(needle)+')');
  pass('Editor: dirty Escape → continue, failed write keeps draft, retry saves and reader refreshes immediately');
  for (const width of [320,390,768,1024,1440]) {
    await b.size(width,844);await b.navigate('#/question/c1_s10_q1');await readOk();
    const toggler=article+' .reader-detail-toggle'; if(await E($(toggler)+'.ariaExpanded')!=='true')await C(toggler);
    await W($(article+' .reader-table table')+'?.getBoundingClientRect().width>0');
    const geom=await E('({width:innerWidth,scroll:document.documentElement.scrollWidth,main:document.querySelector("#main-content").clientWidth,mainScroll:document.querySelector("#main-content").scrollWidth})');
    assert(geom.scroll<=width+1&&geom.mainScroll<=geom.main+1,JSON.stringify(geom));
    if(width===390){await snap('after-reader-390'); }
  }
  pass('Real technical answer table/code at 320–1440: main and document fit, details survive theme changes');
  await b.size(390,844);await b.navigate('#/topic/c1_s1');await has('[data-row]');
  const scroller=await E("(()=>{const e=document.querySelector('#main-content');e.scrollTop=320;return e.scrollTop})()");
  await search(folded);await W($(opt)+'?.innerText.includes("Trong đáp án")',12000);await K('ArrowDown');await K('Enter');await gone('dialog[open]');
  await W($(article+' mark.reader-match')+'?.textContent.length>0',10000);assert.equal(await activeId(),'c1_s1_q1');assert.equal(await E($(article+' .reader-detail-toggle')+'.ariaExpanded'),'true');
  const m=await E('(()=>{const r=document.querySelector("mark.reader-match").getBoundingClientRect();return {top:r.top,bottom:r.bottom,height:innerHeight}})()');
  assert(m.top<m.height&&m.bottom>0,JSON.stringify(m));
  await E("history.back()");await has(searchBox);assert.equal(await E($(searchBox)+'.value'),folded);await K('Escape');await gone('dialog[open]');
  assert.match(await E("location.hash"),/topic\/c1_s1$/);out.restoredScroll={before:scroller,after:await E("document.querySelector('#main-content').scrollTop")};assert(Math.abs(out.restoredScroll.before-out.restoredScroll.after)<=2,JSON.stringify(out.restoredScroll));
  pass('Mobile: unaccented personal full-text search → expanded visible detail match → Back restores query, topic and scroll');
  await clean('#/question/c1_s16_q14');await readOk();await C(article+' .reader-detail-toggle');assert(await E($(article+' .reader-detail')+'.innerText.length>500'));await b.navigate('#/question/c1_s4_q17');await readOk();await C(article+' .reader-detail-toggle');assert(await E($(article+' .reader-detail')+'.innerText.length>300'));
  pass('Long answer and known malformed math article retain readable body');
  await clean();await update('progress',{c1_s1_q1:{status:'review',reviewCount:2}});await update('answers',{c1_s1_q1:'## Tóm tắt\nNội dung cá nhân cho thẻ.\n\n## Đi sâu\nVí dụ khác.'});await b.navigate();await has('.overview');
  for(let i=0;i<2;i++){
    await C('#flashcard-btn');await has('.flash-dialog select');await sel('.flash-dialog select','review');await button('.flash-dialog','Bắt đầu ôn');await has('.flash-question');await K(' ','Space');await W("document.querySelector('.flash-dialog .grade-button:not(:disabled)')");
    assert((await txt('.flash-dialog .reader-summary')).includes('Nội dung cá nhân cho thẻ.'));await K(i?'4':'2','Digit'+(i?'4':'2'));
    await W("document.querySelector('.flash-dialog')?.innerText.includes('Đã hoàn thành phiên ôn')");await K('Escape');await gone('dialog[open]');
    const record=(await stored('progress')).c1_s1_q1;assert.equal(record.reviewCount,3+i);assert.equal(record.status,i?'mastered':'review');
  }
  assert.equal(Object.values((await stored('stats')).dailyCounts).reduce((a,v)=>a+v,0),2);
  pass('Two short flashcard sessions: custom Markdown shown, Space + number key, no duplicated progress or grading handlers');
  await b.size(1440,900);await clean();
  for(let i=0;i<5;i++){
    await b.navigate();await has('.overview');out.readyMs.push(await E("Math.round(performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd)"));
    await E("window.startReading=performance.now();document.querySelector('.chapter-primary').click()");
    await readOk();out.openTextMs.push(await E("Math.round(performance.now()-startReading)"));
  }
  const terms=['java','spring','thread']; // Titles vs full-text are deliberately reported separately.
  await search(terms[0]);await W($(opt)+'?.textContent.length>2');await W("document.querySelector('.study-search-dialog [role=status][hidden]')",12000);
  await pause();
  for(let i=0;i<30;i++){
    const q=terms[(i+1)%terms.length];
    const ms=await E(`(()=>{const input=document.querySelector('[role=combobox]'),start=performance.now();input.value=${JSON.stringify(q)};input.dispatchEvent(new Event('input',{bubbles:true}));return new Promise((res,rej)=>{const read=()=>{if(document.querySelector('[role=option]')?.innerText.toLowerCase().includes(${JSON.stringify(q)}))res(Math.round((performance.now()-start)*10)/10);else if(performance.now()-start>1500)rej(Error('title timeout'));else requestAnimationFrame(read)};requestAnimationFrame(read)})})()`);out.searchTitleMs.push(ms);
  }
  await K('Escape');await gone('dialog[open]');
  const words=Array.from({length:30},(_,i)=>'zfixturetoken'+(1000+i));
  await update('answers',{c1_s1_q1:'## Tóm tắt\nfixture\n\n## Clé\n'+words.join(' ')});await b.navigate();await has('.overview');
  await search(words[0]);await W($(opt)+'?.textContent.includes("Trong đáp án")',12000);
  for(const q of words){
    const ms=await E(`(async()=>{const e=document.querySelector('[role=combobox]'),t=performance.now();e.value=${JSON.stringify(q)};e.dispatchEvent(new Event('input',{bubbles:true}));while((document.querySelector('[role=option] mark')?.textContent)!==${JSON.stringify(q)}){if(performance.now()-t>2000)throw Error('no matched result');await new Promise(r=>requestAnimationFrame(r))}return Math.round((performance.now()-t)*10)/10})()`);out.searchAnswerMs.push(ms);
  }
  pass('Timing samples: 5 navigation + 5 readable answer loads, 30 title + 30 warm full-text queries');
  out.unhandled=b.errors;assert.deepEqual(b.errors,[]);
}finally{
  await writeFile(dir+'/after.json',JSON.stringify(out,null,2));
  await b.close();
}
