import { groupVisual, icon, shortTitle, topicIcon } from '../utils/icons.js';
import { storage } from '../utils/storage.js';

/** Navigation is built once; status updates never replace the focused link. */
export function createSidebar(container, data, { onTopic, onHome }) {
  container.innerHTML = `<div class="nav-scroll">
    <div class="nav-section-label">KHÔNG GIAN HỌC TẬP</div>
    <button type="button" class="nav-home">${icon('home',18)}<span>Tổng quan</span></button>
    <nav aria-label="Nhóm và chủ đề"></nav>
  </div>
  <div class="nav-foot"><div class="nav-progress-card"><span class="nav-foot-icon">${icon('user',20)}</span><div class="nav-progress-body"><strong>Tiến độ cá nhân</strong><progress class="nav-progress" aria-label="Tỷ lệ câu luyện phỏng vấn đã ôn" max="100" value="0"></progress><small class="nav-progress-caption">0% đã ôn · Lưu trên trình duyệt</small></div></div></div>`;
  const home = container.querySelector('.nav-home');
  home.addEventListener('click', onHome);
  const nav = container.querySelector('nav');
  const rows = [];
  const bar=container.querySelector('.nav-progress');
  const summary=container.querySelector('.nav-progress-caption');
  const streakBadge=document.getElementById('streak-badge');
  if (streakBadge) streakBadge.innerHTML=icon('flame',16)+'<span></span>';
  const setOpen = (button, list, open) => {
    button.setAttribute('aria-expanded', String(open)); list.hidden = !open;
  };
  for (const [kind, label] of [['questions','Luyện phỏng vấn'], ['guide','Hướng dẫn']]) {
    const heading = document.createElement('h2');
    heading.className = 'nav-section-label';
    heading.textContent = label;
    nav.append(heading);
    for (const card of data.cards.filter(c => c.type === kind)) {
      const button = document.createElement('button');
      const [name] = groupVisual[card.id] || ['book'];
      button.type='button'; button.className = 'nav-group';
      button.innerHTML = `${icon(name,18)}<span></span>${icon('chevron-right',14)}`;
      button.querySelector('span').textContent = shortTitle(card.title);
      const list = document.createElement('ul');
      list.className = 'nav-topics'; list.id = 'nav-' + card.id;
      button.setAttribute('aria-controls',list.id); setOpen(button,list,card.id==='card_1');
      button.addEventListener('click', () => setOpen(button,list,list.hidden));
      nav.append(button,list);
      for (const sec of card.sections) {
        const item=document.createElement('li'), topic=document.createElement('button');
        topic.type='button'; topic.className='nav-topic';
        const glyph=document.createElement('span'); glyph.className='nav-topic-icon'; glyph.innerHTML=topicIcon(sec,18);
        const title=document.createElement('span'); title.className='nav-topic-title'; title.textContent=shortTitle(sec.title);
        const count=document.createElement('span'); count.className='nav-topic-count';
        topic.append(glyph,title,count); item.append(topic); list.append(item);
        topic.addEventListener('click', () => onTopic(sec.id));
        rows.push({sec,topic,button,list,count,isPractice:kind==='questions'});
      }
    }
  }
  let previousActive;
  function update(progress={}, activeSectionId=null) {
    if (!activeSectionId) home.setAttribute('aria-current','page'); else home.removeAttribute('aria-current');
    let allReviewed=0,allTotal=0;
    for (const {sec,topic,button,list,count,isPractice} of rows) {
      let mastered=0,reviewed=0;
      for (const q of sec.questions) {
        const status=progress[q.id]?.status;
        if (status === 'mastered') mastered++;
        if (['learning','review','mastered'].includes(status)) reviewed++;
      }
      const total=sec.questions.length, pct=total ? Math.round(reviewed/total*100):0;
      if (isPractice) {allTotal+=total;allReviewed+=reviewed;}
      const caption=sec.id===activeSectionId?reviewed+'/'+total+' · '+pct+'%':String(total);
      if (count.textContent !== caption) count.textContent=caption;
      count.title=reviewed+' đã ôn · '+mastered+' đã vững / '+sec.questions.length;
      count.setAttribute('aria-label',count.title);
      if (sec.id===activeSectionId) {
        topic.setAttribute('aria-current','page'); button.classList.add('has-active');
        if (previousActive!==activeSectionId) setOpen(button,list,true);
      } else topic.removeAttribute('aria-current');
    }
    for (const group of nav.querySelectorAll('.nav-group')) group.classList.toggle('has-active',!!group.nextElementSibling?.querySelector('[aria-current="page"]'));
    const pct=allTotal ? Math.round(allReviewed/allTotal*100):0;
    bar.value=pct;
    bar.setAttribute('aria-valuetext',allReviewed+'/'+allTotal+' câu luyện phỏng vấn đã ôn ('+pct+'%)');
    summary.textContent=pct+'% đã ôn · Lưu trên trình duyệt';
    const streak=storage.getStats().streak;
    if(streakBadge) {
      streakBadge.hidden=!(Number.isInteger(streak)&&streak>0);
      streakBadge.querySelector('span').textContent=streak+' ngày';
      streakBadge.title='Chuỗi ôn tập '+streak+' ngày';
    }
    previousActive=activeSectionId;
  }
  return { update };
}
