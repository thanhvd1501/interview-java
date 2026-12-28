// Actual routes, native Back, persistent reading anchors and filtered progression.
import assert from 'node:assert/strict';
import {launch} from './browser.mjs';
const b=await launch(process.argv[2]||'dist',process.argv[3]||'/cv/');
const E=b.evaluate,W=b.wait,C=b.click;
try {
  await b.size(1440,820); await b.navigate(); await W("document.querySelector('.chapter-primary')");
  await E("localStorage.setItem('interview_prep_progress',JSON.stringify({c1_s1_q1:{status:'review'},c1_s1_q3:{status:'review'}}))");
  await b.navigate('#/topic/c1_s1'); await E('location.reload()'); await W("document.querySelector('[data-filter=review]')");
  await C('[data-filter=review]'); await W("document.querySelectorAll('[data-row]:not([hidden])').length===2");
  await C('[data-row=c1_s1_q1] .question-header'); await W("document.querySelector('.reader-summary p')");
  await C('.is-open .quick-status:nth-child(2)');
  assert.equal(await E("!!document.querySelector('[data-row=c1_s1_q1]:not([hidden]) .is-open')"),true,'graded active stays in selected filter');
  await C('.is-open .question-next');
  await W("location.hash==='#/question/c1_s1_q3' && !!document.querySelector('.reader-summary p')");
  assert.equal(await E("document.querySelectorAll('[data-row]:not([hidden])').length"),1);
  await C('.is-open .question-next'); await W("!document.querySelectorAll('.empty-state')[1].hidden");
  await E("Array.from(document.querySelectorAll('.empty-state:not([hidden]) button')).at(-1).click()");
  await W("location.hash==='#/topic/c1_s1' && document.querySelectorAll('[data-row]:not([hidden])').length===20");

  await C('[data-row=c1_s1_q1] .question-header'); await W("document.querySelector('.is-open .reader-summary p')");
  await C('.is-open .question-reader-tools button:first-of-type');await W("document.querySelector('.focus-page .reader-outline nav button')");
  const anchor=await E("(()=>{const links=[...document.querySelectorAll('.reader-outline nav button')];const a=links.find(x=>x.dataset.depth==='2'&&!x.textContent.includes('30 giây')); a.click(); return a.dataset.outlineKey;})()");
  await W("JSON.parse(localStorage.getItem('interview_prep_settings')).lastReading?.heading==="+JSON.stringify(anchor));
  await C('#home-btn');await W("document.querySelector('.chapter-primary')?.textContent.includes('Học tiếp')");
  await E('location.reload()');await W("document.querySelector('.chapter-primary')?.textContent.includes('Học tiếp')");
  await C('.chapter-primary');await W("document.querySelector('.is-open .reader-detail-toggle')?.getAttribute('aria-expanded')==='true'");
  assert.equal(await E("document.activeElement.dataset.readerKey"),anchor,'resume returns to exact heading');
  await b.size(390,844);await W("!!document.querySelector('.focus-page')");
  await C('#sidebar-toggle');await W("document.body.classList.contains('drawer-open')");
  await E("[...document.querySelectorAll('.nav-topic')].find(x=>x.textContent.includes('Collections')).click()");
  await W("location.hash==='#/topic/c1_s2'&&!document.body.classList.contains('drawer-open')");
  assert.equal(await E("document.activeElement.id"),'section-title');
  assert.deepEqual(b.errors,[]);console.log('PASS: filtered grade/next/end, resume to saved heading after reload, mobile drawer focus.');
} catch(e){console.error('Navigation diagnostics',await E("({hash:location.hash,progress:JSON.parse(localStorage.getItem('interview_prep_progress')||'{}'),summary:document.querySelector('.reader-summary')?.textContent.slice(0,80),next:document.querySelector('.is-open .question-next')?.getBoundingClientRect().toJSON(),scroll:document.querySelector('#main-content').scrollTop})"));throw e} finally {await b.close();}