// Focused regressions for the actual production study UI. Isolated temporary browser profile.
// Usage: node scripts/tests/study-tools.mjs dist /cv/
import assert from 'node:assert/strict';
import {launch} from './browser.mjs';
const app=await launch(process.argv[2]||'dist',process.argv[3]||'/cv/');
const {evaluate:js,click,wait,key,navigate}=app;
try {
  await app.size(1440);await navigate();await wait("document.querySelector('#flashcard-btn')");
  // Two learning, three review, one mastered; the guide must never enter the study deck.
  await js(`(()=>{
    const p={},a={};for(const [i,status] of ['review','review','review','learning','learning','mastered'].entries()){
      const id='c1_s1_q'+(i+1);p[id]={status,reviewCount:1};
      a[id]='## Tóm tắt\\n\\nCá nhân '+id+'\\n\\n## Chi tiết\\n\\nNội dung đầy đủ '+id;
    }
    p.c3_s1_q1={status:'mastered'};localStorage.setItem('interview_prep_progress',JSON.stringify(p));
    localStorage.setItem('interview_prep_answers',JSON.stringify(a));return true;
  })()`);
  await navigate('#/question/c1_s1_q1');await js('location.reload(); true');
  await wait("document.querySelector('.question-answer')?.textContent.includes('Cá nhân c1_s1_q1')");
  const clickText=async(label,scope='dialog[open]:last-of-type')=>{
    const target=JSON.stringify(scope), word=JSON.stringify(label);
    const found=await js(`(()=>{const box=document.querySelector(${target});const b=[...(box?.querySelectorAll('button')||[])].find(b=>b.textContent.trim()===${word}&&b.getClientRects().length);if(!b)return false;document.querySelector('[data-study-test-button]')?.removeAttribute('data-study-test-button');b.setAttribute('data-study-test-button','');return true})()`);
    assert.ok(found,'button: '+label);await click('[data-study-test-button]');
  };
  await click('#stats-btn');
  await wait("document.querySelector('.progress-dialog .tool-stat')");
  assert.deepEqual(await js("[...document.querySelectorAll('.progress-dialog .tool-stat strong')].map(x=>x.textContent)"),['6 / 924','1 / 924','2','3']);
  await key('Escape');await wait("!document.querySelector('dialog[open]')");
  assert.equal(await js("document.activeElement.id"),'stats-btn');

  // Failed localStorage write cannot close the editor, override the original, or lose the textarea.
  await app.size(390);
  await clickText('Chỉnh sửa','[data-question-id=c1_s1_q1]');await wait("document.querySelector('.editor-textarea')");
  await js(`(()=>{const a=document.querySelector('.editor-textarea');a.value+='\\n\\nDấu thử editor-QA';a.dispatchEvent(new Event('input',{bubbles:true}));window.realSet=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='interview_prep_answers')throw new DOMException('Test quota','QuotaExceededError');return realSet.call(this,k,v);};a.focus();return true;})()`);
  await key('s','KeyS',{modifiers:2});
  await wait("document.querySelector('.editor-dialog .tool-error')?.textContent.includes('Không lưu được')");
  assert.ok(!await js("JSON.parse(localStorage.getItem('interview_prep_answers')).c1_s1_q1.includes('editor-QA')"));
  await clickText('Xem trước');await wait("document.querySelector('.editor-preview')?.innerText.includes('Dấu thử editor-QA')");
  await key('Escape');await wait("document.querySelector('.confirm-dialog[open]')");
  await key('Tab','Tab',{modifiers:8});
  assert.equal(await js('document.activeElement.textContent'),'Tiếp tục sửa');
  await key('Tab');assert.equal(await js('document.activeElement.getAttribute("aria-label")'),'Đóng');
  await clickText('Tiếp tục sửa');
  await js("Storage.prototype.setItem=window.realSet; true");
  await clickText('Thử lưu lại');await wait("!document.querySelector('.editor-dialog')");
  assert.ok(await js("JSON.parse(localStorage.getItem('interview_prep_answers')).c1_s1_q1.includes('editor-QA')"));

  await app.size(1440);await click('#flashcard-btn');
  await wait("document.querySelector('.flash-dialog .tool-input')");
  await js("document.querySelector('.flash-dialog select').value='review';document.querySelector('.flash-dialog select').dispatchEvent(new Event('change'));true");
  await clickText('Bắt đầu ôn');
  const seen=[],prefix='Cá nhân c1_s1_q';
  for(let i=0;i<3;i++){
    await wait("document.querySelector('.flash-dialog .flash-question')");
    await key(' ','Space');
    await wait("document.querySelector('.grade-button:not(:disabled)')");
    const body=await js("document.querySelector('.tool-reader').textContent");
    assert.ok(body.includes(prefix),'personal, not bundled, answer is shown');
    seen.push(body.match(/Cá nhân (c1_s1_q\d+)/)[1]);
    if(i===0){
      await js("Storage.prototype.setItem=function(k,v){if(k==='interview_prep_progress')throw new Error('fixture');return realSet.call(this,k,v)};true");
      await key('1','Digit1');
      await wait("document.querySelector('.flash-dialog .tool-error')?.textContent.includes('Thẻ chưa được chấm')");
      assert.equal(await js("localStorage.getItem('interview_prep_stats')"),null);
      await js("Storage.prototype.setItem=window.realSet;true");
    }
    await key(i===0?'1':'4',i===0?'Digit1':'Digit4');
  }
  assert.equal(new Set(seen).size,3,'no repeated cards; out-of-scope guides never selected');
  await wait("document.querySelector('.flash-dialog .flash-question')?.textContent.includes('hoàn thành')");
  assert.equal(await js("Object.values(JSON.parse(localStorage.getItem('interview_prep_stats')).dailyCounts).reduce((a,b)=>a+b,0)"),3);
  await clickText('Ôn lại câu chưa nhớ (1)');await key(' ','Space');
  await wait("document.querySelector('.grade-button:not(:disabled)')");
  assert.ok((await js("document.querySelector('.tool-reader').textContent")).includes(seen[0]));
  await key('2','Digit2');await clickText('Xong');
  await wait("!document.querySelector('.study-dialog')");
  await key('4','Digit4');
  assert.equal(await js("Object.values(JSON.parse(localStorage.getItem('interview_prep_stats')).dailyCounts).reduce((a,b)=>a+b,0)"),4,'no keyboard listener after modal closed');
  assert.deepEqual(app.errors,[]);
  console.log('PASS study tools: legacy counts, personal answers, two write failures/retry, mobile preview and dirty close/focus, no duplicates, keyboard ratings, end/retry, listener cleanup');
} finally {await app.close();}

