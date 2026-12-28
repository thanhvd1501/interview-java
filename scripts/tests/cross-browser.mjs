// Optional verification: PW_PACKAGE points to a separately installed playwright/index.mjs.
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {serveBuild} from './browser.mjs';
const pw=await import(process.env.PW_PACKAGE ? pathToFileURL(process.env.PW_PACKAGE).href : 'playwright');
const local=await serveBuild(process.argv[2]||'dist',process.argv[3]||'/cv/');
const outcomes=[];
try {
 for(const name of (process.env.TEST_ENGINES||'chromium,firefox').split(',')){
  let b;const result={engine:name,checks:[]};outcomes.push(result);
  try {
   b=await pw[name].launch({headless:true});result.version=b.version();
   const p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
   p.setDefaultTimeout(7000); await p.route('https://**',r=>r.abort());await p.goto(local.url);
   await p.getByRole('button',{name:/Tìm câu hỏi/}).waitFor();
   await p.getByRole('button',{name:'Mở điều hướng'}).click();await p.locator('body.drawer-open').waitFor();
   assert.equal(await p.locator('#main-content').evaluate(e=>e.inert),true);
   await p.keyboard.press('Escape');await p.locator('body.drawer-open').waitFor({state:'detached'});
   result.checks.push('390px drawer, keyboard dismissal, inert background');
   await p.getByRole('button',{name:'Bắt đầu học'}).click();await p.locator('.study-question.is-open .reader-summary p,.study-question.is-open .reader-summary li').first().waitFor();
   assert.match(p.url(),/c1_s1_q1$/);await p.getByRole('button',{name:'Xem chi tiết',exact:true}).click();
   await p.locator('.reader-diagram-image svg').first().waitFor({timeout:20000});
   await p.locator('[data-reader-zoom]').first().click();await p.getByRole('dialog',{name:'Sơ đồ phóng to'}).waitFor();await p.keyboard.press('Escape');
   await p.locator('.reader-zoom[open]').waitFor({state:'detached'});result.checks.push('Actual Q1 rendered diagram, zoom and Escape');
   await p.locator('#theme-toggle').click();await p.waitForFunction(()=>document.documentElement.dataset.theme==='dark');
   await p.locator('.reader-diagram-image svg').first().waitFor();assert.equal(await p.locator('.study-question.is-open .reader-detail-toggle').getAttribute('aria-expanded'),'true');
   result.checks.push('Light/dark switch preserves expanded body');
   await p.goto(local.url+'#/question/c1_s4_q17');await p.locator('.reader-detail-toggle').click();await p.locator('.reader-math .katex, .reader-math-error pre').first().waitFor({state:'attached'});assert.match(await p.locator('.reader-detail').textContent(),/DiscardPolicy/);result.checks.push('Technical equation and following article remain readable');
   await p.goto(local.url);await p.evaluate(()=>{localStorage.setItem('interview_prep_progress',JSON.stringify({c1_s1_q1:{status:'review'},c1_s1_q2:{status:'review'}}))});await p.reload();
   await p.locator('.is-review').first().click();
   assert.match(p.url(),/#\/review$/);
   await p.locator('[data-row=c1_s1_q1] .question-header').click();
   await p.locator('.reader-status-select:visible').selectOption('mastered');await p.locator('.study-question.is-open[data-status=mastered]').waitFor();
   await p.locator('.study-question.is-open .question-next').click();
   await p.waitForFunction(()=>location.hash.endsWith('c1_s1_q2'));result.checks.push('Cross-topic review filter retains newly mastered article until Next');
   await p.route('**/assets/study-search-*.json',r=>r.abort());await p.keyboard.press('Control+k');
   await p.getByRole('combobox',{name:'Từ khóa tìm kiếm'}).fill('@Transactional');
   await p.locator('.study-search-retry').waitFor({timeout:12000});await p.locator('.study-search-options [role=option]').first().waitFor();
   await p.unroute('**/assets/study-search-*.json');await p.locator('.study-search-retry').click();await p.locator('.study-search-retry').waitFor({state:'hidden'});
   await p.getByRole('combobox',{name:'Từ khóa tìm kiếm'}).fill('==');await p.locator('.study-search-options [role=option]').first().waitFor();await p.keyboard.press('ArrowDown');await p.keyboard.press('Enter');await p.locator('mark.reader-match').first().waitFor();
   result.checks.push('Offline index failure leaves title search usable; Retry restores full index; symbols, keyboard selection');
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
   assert.equal(await p.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),true);
   result.checks.push('Reduced-motion environment and no horizontal page overflow');
   console.log(name,b.version(),result.checks);
  } catch(e){result.error=e.message;console.error(name,e.message);process.exitCode=1}
  finally{await b?.close()}
 }
}finally{await writeFile((process.env.QA_EVIDENCE_DIR||'docs/redesign-qa')+'/engines.json',JSON.stringify(outcomes,null,2));await local.close()}