// Run against an unmodified production build of 14c8a40; saves evidence locally.
import { launch, sleep } from './browser.mjs';
import { mkdir,writeFile } from 'node:fs/promises';
const out='docs/redesign-qa', results={revision:'14c8a40',searchTitleMs:[],readyMs:[],openTextMs:[]};
await mkdir(out,{recursive:true});const b=await launch(process.argv[2]||'dist');
try{
  results.browser=b.version;
  for(const width of [390,1440]){
    await b.size(width,width===390?844:900);await b.navigate();
    await b.wait("document.querySelector('#welcome-stats .stat-item')");
    // Wait out legacy entry animation before taking the visual baseline.
    await sleep(550);await writeFile(out+'/before-'+width+'.png',await b.screenshot());
    results['home'+width]=await b.evaluate("({hasSearch:document.querySelector('.search-input').getBoundingClientRect().width>0,sidebarRight:Math.round(document.querySelector('#sidebar').getBoundingClientRect().right),viewport:innerWidth,document:document.documentElement.scrollWidth})");
  }
  for(let i=0;i<5;i++){
    await b.navigate();await b.wait("document.querySelector('#welcome-stats .stat-item')"); results.readyMs.push(await b.evaluate("Math.round(performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd)"));
    await b.evaluate("document.querySelector('#start-review-btn').click()");
    await b.evaluate("window.beg=performance.now(); document.querySelector('#question-c1_s1_q1 .question-header').click()");
    await b.wait("document.querySelector('.answer-body[data-rendered]')"); results.openTextMs.push(await b.evaluate("Math.round(performance.now()-beg)"));
  }
  // Measure typing-to-render, not just scanning: 30 real input events, 3 queries.
  for(let i=0;i<30;i++) {
    const q=['java','spring','thread'][i%3];
    const ms=await b.evaluate(`new Promise((resolve,reject)=>{const input=document.querySelector('.search-input'),out=document.querySelector('.search-results'),t=performance.now();const o=new MutationObserver(()=>{if(out.querySelector('.search-result-item')){o.disconnect();resolve(Math.round(performance.now()-t))}});o.observe(out,{childList:true,subtree:true});input.value=${JSON.stringify(q)};input.dispatchEvent(new Event('input',{bubbles:true}));setTimeout(()=>{o.disconnect();reject(Error('search did not render'))},1500)})`);
    results.searchTitleMs.push(ms);
  }
  results.pageErrors=b.errors;await writeFile(out+'/before.json',JSON.stringify(results,null,2));console.log(results);
}finally{await b.close()}