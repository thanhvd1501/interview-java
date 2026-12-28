// Production-only smoke; use a fresh isolated Chromium/Edge profile.
// node scripts/tests/sky-blue.mjs [dist] [base] [--fixture]
// --fixture is for an isolated Vite build from sky-blue-fixture.mjs, never real corpus.
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {launch,sleep} from './browser.mjs';
const dir='docs/sky-blue-qa';await mkdir(dir,{recursive:true});
const fixture=process.argv.includes('--fixture');
const b=await launch(process.argv[2]||'dist',process.argv[3]||'/cv/');
const {evaluate:E,wait:W,click:C,key:K}=b,out={browser:b.version,fixture,passed:[],sizes:[]};
const $=s=>'document.querySelector('+JSON.stringify(s)+')';
const topic='#/topic/c1_s1';
const rows=() => E("[...document.querySelectorAll('[data-row]:not([hidden])')].filter(e=>!e.closest('[hidden]')).map(e=>e.dataset.row)");
const count=async n=>{await W("[...document.querySelectorAll('[data-row]:not([hidden])')].length==="+n);assert.equal((await rows()).length,n)};
const pass=s=>{out.passed.push(s);console.log('PASS '+s)};
const input=async (s,v)=>E(`(()=>{const el=${$(s)};el.value=${JSON.stringify(v)};el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))})()`);
const set=(key,v)=>E(`localStorage.setItem(${JSON.stringify('interview_prep_'+key)},${JSON.stringify(JSON.stringify(v))})`);
const stored=key=>E(`JSON.parse(localStorage.getItem(${JSON.stringify('interview_prep_'+key)})||'{}')`);
async function navigate(hash){await b.navigate(hash);await W("document.querySelector('.topic-hero')")}
async function snap(name){await sleep(280);await writeFile(dir+'/'+name+'.png',await b.screenshot())}
async function toggleFilterSheet(){
  await E("document.querySelector('.topic-options').open=true");
  await W("document.querySelector('.topic-options[open]')");
}
const q=(n,tail='')=>`[data-row=c1_s1_q${n}] ${tail}`.trim();
const button=(n)=>q(n,'.question-bookmark');
async function bookmark(n){
  await C(button(n));
}
async function assertHeader(n,on) {
  assert.equal(await E($(button(n))+'.getAttribute("aria-pressed")'),String(on));
}
try{
  await b.size(1440,900);await navigate(topic);await count(20);
  if(!fixture){
    await snap('fresh-desktop');
    assert.equal(await E($('.topic-ring-value')+'.textContent.trim()'),'0% Hoàn thành');
    const counts=await E("Object.fromEntries([...document.querySelectorAll('[data-filter]')].map(x=>[x.dataset.filter,x.textContent.trim()]))");
    assert.match(counts.all,/20/);assert.match(counts.mastered,/0/);
    pass('Fresh state 0%, all 20 questions, no invented metadata');
    await set('progress',Object.fromEntries(Array.from({length:6},(_,i)=>[`c1_s1_q${i+1}`,{status:'mastered',reviewCount:1}])));
    await E("location.reload()");await W("document.querySelector('.topic-ring-value')?.textContent.trim()==='30% Hoàn thành'");
    await count(20);await snap('topic-desktop');
    const header=await E($('.topic-hero')+'.innerText'); assert.match(header,/Java Core/i); assert.match(header,/6\s*\/\s*20/);
    for (const [status,expected] of Object.entries({all:20,not_started:14,learning:0,review:0,mastered:6})){
      assert.equal(Number(await E($('[data-filter='+status+'] .filter-count')+'.textContent')),expected);
    }
    assert(await E("document.querySelector('#sidebar [aria-current=page]')?.textContent.includes('6/20')")); for(const [metric,n] of Object.entries({total:20,mastered:6,learning:0,not_started:14}))assert.equal(Number(await E($('.topic-metric[data-metric='+metric+'] strong')+'.textContent')),n);
    await C('[data-filter=mastered]');await count(6);await C('[data-filter=not_started]');await count(14);await C('[data-filter=learning]');await count(0);await C('[data-filter=all]');await count(20);
    pass('6/20 mastered: 30% ring and sidebar, all five filter counts agree, filter selects exact question population');
    // User action, not invoking router or components directly.
    await C('#topic-continue');await W("location.hash.startsWith('#/question/')&&document.querySelector('.study-question.is-open .reader-summary')?.textContent.length>20");
    assert.equal(await E("document.querySelector('.study-question.is-open').dataset.questionId"),'c1_s1_q7');await input('.study-question.is-open .reader-status-select','learning');await W("document.querySelector('.topic-ring-value')?.textContent.trim()==='35% Hoàn thành'");assert.equal(Number(await E($('.topic-metric[data-metric=learning] strong')+'.textContent')),1);await input('.study-question.is-open .reader-status-select','not_started');await W("document.querySelector('.topic-ring-value')?.textContent.trim()==='30% Hoàn thành'");await b.navigate(topic);await W("document.querySelector('#topic-flashcards')");
    await C('#topic-flashcards');await W("document.querySelector('dialog.flash-dialog select')");
    assert.equal(await E("document.querySelector('dialog.flash-dialog select').value"),'topic');
    await K('Escape');await W("!document.querySelector('dialog[open]')");
    pass('Hero Continue chooses next unmastered; progress ring and metrics update live on rating; Flashcard opens actual current-topic session');
    await count(20);
    await input('#topic-quick-search','ghi de equals');await count(1);assert.deepEqual(await rows(),['c1_s1_q2']);
    await C('[data-filter=not_started]');await count(0);
    await C('[data-filter=mastered]');await count(1);
    await C('[data-filter=all]');await input('#topic-quick-search','==');await W("[...document.querySelectorAll('[data-row]:not([hidden])')].some(e=>e.dataset.row==='c1_s1_q1')");
    await input('#topic-quick-search','');await count(20);
    await input('#topic-difficulty','basic');await count(0);
    await input('#topic-difficulty','unclassified');await count(20);
    await input('#topic-difficulty','all');await count(20);
    pass('No-accent and symbol quick search combines with status; absent metadata not invented or misclassified');
    await bookmark(1);await assertHeader(1,true);assert.equal((await stored('settings')).bookmarks.c1_s1_q1,true);
    assert.equal(await E('location.hash'),topic,'Bookmark must not accidentally open its adjacent accordion');
    await toggleFilterSheet();await C('#topic-bookmarked');await count(1);assert.deepEqual(await rows(),['c1_s1_q1']);
    if (!(await E($('.topic-options')+'.open'))) await toggleFilterSheet();
    await C('#topic-bookmarked');await count(20);
    await E("location.reload()");await W($(button(1))+'?.getAttribute("aria-pressed")==="true"');await count(20);
    await bookmark(1);await assertHeader(1,false);
    pass('Bookmark toggles without navigation; persisted in local settings, bookmarked filter works and unmark restores state');
    await input('#topic-quick-search','ghi de equals');await C(q(2,'.question-header'));await W("document.querySelector('.study-question.is-open .reader-summary')?.textContent.length>20");
    await E('history.back()');await W("location.hash==="+JSON.stringify(topic));await W("document.querySelector('#topic-quick-search')?.value==='ghi de equals'");await count(1);
    await input('#topic-quick-search','');
    pass('Back returns to exact quick-search term and result set from opened card');
    await C('#search-container button');await W("document.querySelector('dialog[open] input[role=combobox]')");await input('dialog[open] input[role=combobox]','Collections & Generics');await W("[...document.querySelectorAll('dialog [role=option]')].some(e=>e.textContent.includes('Chủ đề · Mở danh sách'))");await E("(()=>{const x=[...document.querySelectorAll('dialog [role=option]')].find(e=>e.textContent.includes('Chủ đề · Mở danh sách')&&e.textContent.includes('Collections & Generics'));x.dataset.qaTopic='true';})()");await C('[data-qa-topic=true]');await W("location.hash==='#/topic/c1_s2'&& !document.querySelector('dialog[open]')");pass('Global search topic result opens the matching study topic');
    for(const w of [320,390,768,1024,1440]){
      await b.size(w,w<600?844:900);await b.navigate(topic);await W("document.querySelector('.topic-hero')");await sleep(280);
      const sizes=await E(`(()=>{const main=document.querySelector('#main-content'),hero=document.querySelector('.topic-hero'),search=document.querySelector('#search-container button'),a=search.getBoundingClientRect(),r=hero.getBoundingClientRect();return {viewport:innerWidth,document:document.documentElement.scrollWidth,main:main.clientWidth,mainScroll:main.scrollWidth,heroLeft:r.left,heroRight:r.right,searchLeft:a.left,searchRight:a.right}})()`);
      assert(sizes.document<=w+1&&sizes.mainScroll<=sizes.main+1&&sizes.heroLeft>=-1&&sizes.heroRight<=w+1&&sizes.searchRight<=w+1,JSON.stringify(sizes));out.sizes.push(sizes);
      if(w===390)await snap('topic-mobile');if(w===1440)await snap('topic-desktop');
    }
    await C('#theme-toggle');await W("document.documentElement.dataset.theme==='dark'");await snap('topic-dark');
    await C('#theme-toggle');await W("document.documentElement.dataset.theme==='light'");
    await b.command('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    assert(await E("matchMedia('(prefers-reduced-motion: reduce)').matches"));
    const motion=await E("getComputedStyle(document.querySelector('.study-question')).transitionDuration");out.reducedMotion=motion;
    assert(motion.split(',').every(x=>parseFloat(x)<=0.01),motion);
    pass('Widths 320–1440, dark/light and reduced-motion checked in production');
    await b.size(390,844);await navigate(topic);await C('.mobile-filter-toggle');await C('[data-filter=mastered]');await count(6);await C('[data-filter=all]');await count(20);await C('.mobile-filter-toggle');await C(q(1,'.question-bookmark'));await C('.topic-options summary');await C('#topic-bookmarked');await count(1);await C('#topic-bookmarked');await count(20);pass('Mobile: status filter opens via button; bookmark and bookmarked filter physically interactive');
  }else{
    await count(20);
    const first=await E($(q(1))+'.innerText');assert.match(first,/Cơ bản/);assert.match(first,/#OOP/);assert.match(first,/Hay gặp/);
    assert.match(await E($(q(2))+'.innerText'),/Trung bình/);
    assert.match(await E($(q(3))+'.innerText'),/Nâng cao/);
    assert(!/Cơ bản|Trung bình|Nâng cao|Hay gặp|#/.test(await E($(q(4))+'.innerText')));assert(!/Cơ bản|Trung bình|Nâng cao|Hay gặp|#/.test(await E($(q(5))+'.innerText')));
    await assertHeader(1,true);
    await input('#topic-difficulty','basic');await count(1);assert.deepEqual(await rows(),['c1_s1_q1']);
    await input('#topic-difficulty','medium');await count(1);assert.deepEqual(await rows(),['c1_s1_q2']);
    await input('#topic-difficulty','advanced');await count(1);assert.deepEqual(await rows(),['c1_s1_q3']);
    await input('#topic-difficulty','unclassified');await count(17);
    await input('#topic-difficulty','all');await count(20);
    await input('#topic-quick-search','#OOP');await count(2);assert.deepEqual(await rows(),['c1_s1_q1','c1_s1_q2']);await input('#topic-quick-search','oop');await count(2);await input('#topic-quick-search','');
    await toggleFilterSheet();await C('#topic-frequent');await count(1);assert.deepEqual(await rows(),['c1_s1_q1']);
    if (!(await E($('.topic-options')+'.open'))) await toggleFilterSheet();
    await C('#topic-frequent');await count(20);await bookmark(1);await assertHeader(1,false);
    await E("location.reload()");await W($(button(1))+'?.getAttribute("aria-pressed")==="false"');
    await set('progress',Object.fromEntries(Array.from({length:6},(_,i)=>[`c1_s1_q${i+1}`,{status:'mastered',reviewCount:1}])));
    await E("location.reload()");await W("document.querySelector('.topic-ring-value')?.textContent.trim()==='30% Hoàn thành'");
    await snap('metadata-fixture-desktop');pass('Optional metadata and no-field defaults: three valid difficulty tags, tags, frequent flag, filter combinations, source bookmark overridden locally');
  }
  assert.deepEqual(b.errors,[]);
}finally{out.errors=b.errors;await writeFile(dir+(fixture?'/metadata-fixture.json':'/smoke.json'),JSON.stringify(out,null,2));await b.close()}