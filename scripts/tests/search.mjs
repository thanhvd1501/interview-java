import assert from 'node:assert/strict';
import { launch } from './browser.mjs';
// Run against any local production build: node scripts/tests/search.mjs [output] [/base/]
const b = await launch(process.argv[2] || 'dist', process.argv[3] || '/cv/');
const coldStart = [];
try {
  await b.size(390, 844);
  await b.navigate();
  await b.wait("document.querySelector('.study-search-trigger')");
  assert.equal(await b.evaluate("performance.getEntriesByType('resource').some(r=>/study-search-.*\\.json/.test(r.name))"),false);
  await b.click('.study-search-trigger');
  await b.wait("document.querySelector('.study-search-dialog[open]')");
  async function query(raw) {
    return await b.evaluate('new Promise((resolve,reject)=>{' +
      'const q='+JSON.stringify(raw)+',i=document.querySelector(".study-search-input"),l=document.querySelector(".study-search-options"),t=performance.now();'+
      'const timeout=setTimeout(()=>{o.disconnect();reject(Error("No full-text result for "+q))},10000);'+
      'const o=new MutationObserver(()=>{if(l.dataset.fullTextReady==="true"&&l.dataset.resultQuery===q){'+
        'clearTimeout(timeout);o.disconnect();resolve(+(performance.now()-t).toFixed(1))}});o.observe(l,{attributes:true});'+
      'i.value=q;i.dispatchEvent(new Event("input",{bubbles:true}));})');
  }
  // First query includes index fetch/parse; warm timings wait for complete full-text UI, not title-only paint.
  coldStart.push(await query('giai thich'));
  const queries = ['==','@Transactional','heap','thread','interface','annotation','spring','timeout','listen','lambda',
    'java','primitive','pool','liveness','synchronized','sao','thanh phan','b-tree','de quy','JVM','event','array',
    'dao','idempotent','deployment','dau hieu','vuot qua','null','collections','giai thich'];
  const ms = [];
  for (const q of queries) ms.push(await query(q));
  await query('==');
  assert.equal(await b.evaluate("document.querySelector('.study-search-option strong mark')?.textContent"),'==');
  // Use the scoped test profile. User data is never read or changed here.
  await b.evaluate("localStorage.setItem('interview_prep_answers',JSON.stringify({c1_s1_q1:'## Tóm tắt\\nKhông đổi.\\n\\n## Chi tiết\\n\\nMã mẫu: Độc đáo Focus8841.'}));window.dispatchEvent(new StorageEvent('storage',{key:'interview_prep_answers'}))");
  await query('doc dao Focus8841');
  assert.equal(await b.evaluate("document.querySelectorAll('.study-search-option').length"),1);
  assert.equal(await b.evaluate("document.querySelector('.study-search-tag').textContent"),'Trong đáp án');
  await b.key('Enter');
  await b.wait("location.hash==='#/question/c1_s1_q1'");
  await b.wait("!document.querySelector('dialog.study-search-dialog[open]') && [...document.querySelectorAll('mark')].some(e=>e.getClientRects().length && e.textContent.includes('Focus8841'))");
  await b.evaluate('history.back()');
  await b.wait("document.querySelector('.study-search-dialog[open] .study-search-input')?.value==='doc dao Focus8841'");
  await b.wait("document.querySelector('.study-search-option[aria-selected=true]')?.textContent.includes('Focus8841')");
  await b.key('Escape');
  await b.wait("!document.querySelector('.study-search-dialog[open]')");
  assert.deepEqual(b.errors,[]);
  console.log(JSON.stringify({browser:b.version,base:process.argv[3]||'/cv/',width:390,coldFirstQueryMs:coldStart[0],
    warmQueries:ms.length,fullResultsP95Ms:ms.sort((a,b)=>a-b)[Math.ceil(ms.length*.95)-1],flows:'custom answer-only → matching mark → Back to selected result → Escape; Unicode/==; no console exceptions'}));
} finally { await b.close(); }
