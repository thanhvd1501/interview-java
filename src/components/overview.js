import { groupVisual, icon, shortTitle, topicIcon } from '../utils/icons.js';

const shelfPlate = `<svg class="chapter-plate" aria-hidden="true" focusable="false" viewBox="0 0 300 184" fill="none">
  <defs><pattern id="plate-dots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".8" fill="#99D1F1" opacity=".26"/></pattern></defs>
  <rect x="4" y="2" width="290" height="180" fill="url(#plate-dots)"/>
  <g stroke-width="1.1" stroke-linejoin="round">
    <path d="m36 106 116-58 111 57-116 59z" fill="#14649B" stroke="#80C7F3"/>
    <path d="m36 106 1 5 110 58 116-60v-4l-116 59Z" fill="#125C92" stroke="#8DCEF6"/>
    <path d="m36 82 116-58 111 57-116 59z" fill="#2079B6" stroke="#A1DAF8"/>
    <path d="m36 82 1 5 110 58 116-60v-4l-116 59Z" fill="#1B70AA" stroke="#94D4F8"/>
    <path d="m36 58 116-55 111 54-116 58z" fill="#73BCE8" stroke="#D2F1FF"/>
    <path d="m36 58 1 5 110 57 116-59v-4l-116 58Z" fill="#47A1D7" stroke="#D2F1FF"/>
    <path d="m61 58 90-43 86 42-90 45z" fill="#D5EFFC" stroke="#F4FDFF"/>
    <g stroke="#276D9C" stroke-linecap="round">
      <path d="m79 57 22 11 58-28"/>
      <path d="m87 53 14 7 45-22M95 49l8 4 28-14"/>
      <path d="m127 82 58-28m-50 32 43-21m-32 24 20-10"/>
    </g>
    <path d="m186 37 9 4-12 6-9-4z" fill="#1776B5" stroke="#3D99D4"/>
    <path d="m198 43 9 4-12 6-9-4z" fill="#3286BD" stroke="#589FCB"/>
  </g>
  <g stroke="#489ED2" opacity=".8"><path d="M21 48v8m-4-4h8m223 81v8m-4-4h8"/></g>
  <path d="m243 103 17 9h26m-34-34h25m-46 58 20 9h28" stroke="#68B5E2" stroke-dasharray="2 3" opacity=".8"/>
</svg>`;

function btn(label, name, css, handler) {
  const b=document.createElement('button'); b.type='button'; b.className=css;
  if (name) b.innerHTML=icon(name,18);
  const text=document.createElement('span'); text.textContent=label; b.append(text);
  b.addEventListener('click',handler);return b;
}
function metric(label, key, type, amount, total, onClick) {
  const metric=document.createElement(onClick ? 'button':'div');
  metric.className='overview-metric '+type;
  if (onClick) {metric.type='button';metric.addEventListener('click',onClick);}
  metric.innerHTML=`<span class="metric-caption">${icon(key,17)}<span>${label}</span></span>
  <span class="metric-value"><b>${amount}</b>${total===null?'':'<span> / '+total+'</span>'}</span>${onClick?'<span class="metric-link">'+icon('arrow-right',16)+'</span>':''}`;
  return metric;
}

const mounted = new WeakMap();
export function renderOverview(container, {data, totals, last, onStart, onBrowse, onCards, onTopic, onReview}) {
  const existing=mounted.get(container);
  if (existing && existing.page.parentNode === container && existing.data === data && existing.lastId === last?.question?.id) {
    existing.update(totals);
    return existing.page;
  }
  const page=document.createElement('div'); page.className='overview study-page';
  page.innerHTML=`<header class="overview-heading"><div class="eyebrow"><span class="eyebrow-line"></span>Sổ tay phỏng vấn</div>
    <h1 tabindex="-1">Tổng quan</h1><p>Không gian ôn luyện dành cho kỹ sư Java backend.</p></header>
    <section class="next-chapter" aria-labelledby="next-chapter-title">
      <div class="chapter-content"><div class="chapter-label"><span></span></div>
        <h2 id="next-chapter-title"></h2><p></p><div class="chapter-actions"></div></div>
      <div class="chapter-art">${shelfPlate}</div>
    </section>
    <section class="overview-progress" aria-label="Tiến độ luyện phỏng vấn"></section>
    <section class="library-section" aria-labelledby="overview-library-title">
      <header class="library-heading"><div><div class="eyebrow"><span class="eyebrow-line"></span>Mục lục</div><h2 id="overview-library-title" tabindex="-1">Thư viện chủ đề</h2></div>
      <div class="library-count"></div></header>
    </section>`;
  const library=page.querySelector('.library-section');
  const firstSection=data.cards.find(c=>c.type==='questions')?.sections[0];
  const seed=shortTitle(firstSection?.title || 'Java Core');
  page.querySelector('.chapter-label').append(document.createTextNode(last ? 'Đang học' : 'Điểm bắt đầu'));
  page.querySelector('#next-chapter-title').textContent= last?.question?.text || 'Bắt đầu với '+seed;
  const caption=page.querySelector('.chapter-content p');
  caption.textContent=last
    ? [shortTitle(last.card?.title),shortTitle(last.section?.title)].filter(Boolean).join('  /  ')
    : 'Ôn nền tảng qua từng câu hỏi: đọc tóm tắt, đào sâu và tự đánh giá.';
  const trail=caption.textContent;
  const actions=page.querySelector('.chapter-actions');
  const next=btn(last?'Học tiếp':'Bắt đầu học',null,'chapter-primary',onStart);
  next.insertAdjacentHTML('beforeend',icon('arrow-right',17));
  actions.append(next,btn('Chọn chủ đề khác',null,'chapter-secondary',onBrowse || (()=>library.querySelector('h2').focus())));
  const stats=page.querySelector('.overview-progress'), {practice,guide}=totals;
  stats.append(metric('Đã ôn','book','is-reviewed',practice.reviewed,practice.total),
    metric('Đã vững','check','is-mastered',practice.mastered,practice.total),
    metric('Cần ôn','review','is-review',practice.review ?? 0,null,onReview));
  const cardBtn=btn('Ôn bằng thẻ','cards','library-card-button',onCards);
  page.querySelector('.library-count').append(cardBtn);
  const n=data.cards.reduce((s,c)=>s+c.sections.length,0);
  for (const [kind,label,caption] of [
    ['questions','Luyện phỏng vấn',practice.total+' câu'],
    ['guide','Hướng dẫn',guide.reviewed+'/'+guide.total+' bài đã đọc · '+guide.mastered+' đã vững'],
  ]) {
    const groupTitle=document.createElement('div'); groupTitle.className='library-subheading';
    const h=document.createElement('h3'); h.textContent=label;
    const meta=document.createElement('span');meta.textContent=caption; groupTitle.append(h,meta);
    const grid=document.createElement('div');grid.className='library-grid';
    for (const card of data.cards.filter(c=>c.type===kind)) {
      const [symbol,color,description]=groupVisual[card.id]||['book','sky',''];
      const details=document.createElement('details'); details.className='collection '+color;
      const summary=document.createElement('summary');
      const count=card.sections.reduce((sum,s)=>sum+s.questions.length,0);
      summary.innerHTML=`<span class="collection-symbol">${icon(symbol,22)}</span><span class="collection-info"><strong></strong><small></small></span><span class="collection-chevron">${icon('chevron-down',16)}</span>`;
      summary.querySelector('strong').textContent=shortTitle(card.title);
      summary.querySelector('small').textContent=card.sections.length+' chủ đề · '+count+(kind==='guide'?' bài':' câu hỏi');
      const menu=document.createElement('div');menu.className='collection-topics';
      const text=document.createElement('p');text.textContent=description;menu.append(text);
      for (const section of card.sections) {
        const topic=btn(shortTitle(section.title),null,'collection-topic',()=>onTopic(section.id));
        const glyph=document.createElement('span');glyph.className='collection-topic-icon';glyph.innerHTML=topicIcon(section,16);topic.prepend(glyph);
        const num=document.createElement('small'); num.textContent=section.questions.length+(kind==='guide'?' bài':' câu');
        topic.append(num);menu.append(topic);
      }
      details.append(summary,menu);grid.append(details);
    }
    library.append(groupTitle,grid);
  }
  const footer=document.createElement('p');footer.className='overview-footer';
  footer.textContent=n+' chủ đề · '+data.cards.length+' nhóm học';
  page.append(footer); container.replaceChildren(page);
  function update(snapshot) {
    const {practice:p,guide:g}=snapshot;
    for (const [ix,n] of [p.reviewed,p.mastered,p.review ?? 0].entries()) stats.children[ix].querySelector('b').textContent=n;
    const guideMeta=library.querySelectorAll('.library-subheading span')[1];
    if (guideMeta) guideMeta.textContent=g.reviewed+'/'+g.total+' bài đã đọc · '+g.mastered+' đã vững';
    const section=last && snapshot.sections?.[last.section.id];
    if (section) caption.textContent=trail+' · '+section.reviewed+'/'+section.total+' đã ôn';
  }
  update(totals);
  mounted.set(container,{page,data,lastId:last?.question?.id,update});
  return page;
}
