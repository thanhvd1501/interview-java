import { storage, summarizeProgress } from '../utils/storage.js';
import { openDialog, el, button } from './dialog.js';

export function openProgress({data,onReview,trigger}) {
  const dialog=openDialog({title:'Tiến độ học tập',className:'progress-dialog',trigger});
  const stat=(label,value)=>{
    const n=el('div','tool-stat');n.append(el('strong','',value),el('span','',label));return n;
  };
  function render(snapshot) {
    const summary=summarizeProgress(data,snapshot),{practice,guides}=summary;
    const stats=storage.getStats();
    const intro=el('p','tool-lead','Số câu đã ôn là số câu riêng biệt đã được tự đánh giá, không phải tổng số lượt chấm.');
    const grid=el('div','tool-stat-grid');grid.append(stat('Đã ôn',practice.reviewed+' / '+practice.total),stat('Đã vững',practice.mastered+' / '+practice.total),stat('Đang học',practice.learning),stat('Cần ôn',practice.review));
    const toReview=button('Xem câu cần ôn ('+practice.review+')',()=>{dialog.close();onReview?.();});toReview.disabled=!practice.review;
    const rows=el('ul','tool-groups');
    const heading=el('h3','tool-section-title','Theo nhóm học');
    for(const card of data.cards){
      const count=summary.cards[card.id];const item=el('li');
      const label=el('span','',card.title.replace(/^Thẻ\s+\d+\s*[—–-]\s*/u,''));
      const value=el('span','tool-muted',count.reviewed+' / '+count.total+' đã ôn · '+count.mastered+' đã vững');
      const p=el('progress','tool-meter');p.max=count.total||1;p.value=count.reviewed;p.setAttribute('aria-label',label.textContent+' đã ôn');
      item.append(label,value,p);rows.append(item);
    }
    const days=[];
    for(let offset=6;offset>=0;offset--){
      const d=new Date();d.setDate(d.getDate()-offset);
      const key=d.toISOString().slice(0,10);
      days.push({key,count:stats.dailyCounts?.[key]||0});
    }
    const max=Math.max(1,...days.map(d=>d.count));
    const activity=el('div','tool-activity');
    for(const {key,count} of days){
      const entry=el('div','tool-day');
      const graph=el('div','tool-day-track'),bar=el('span');
      bar.style.setProperty('--bar-size',(count/max)*100+'%');graph.append(bar);graph.setAttribute('aria-hidden','true');
      entry.append(el('strong','',count),graph,el('span','',key.slice(5).split('-').reverse().join('/')));
      entry.setAttribute('aria-label',key+': '+count+' lượt chấm');activity.append(entry);
    }
    dialog.body.replaceChildren(intro,grid,toReview,heading,rows,el('p','tool-muted','Bài hướng dẫn được tính riêng: '+guides.reviewed+' / '+guides.total+' đã ôn · '+guides.mastered+' đã vững.'),el('h3','tool-section-title','Lượt đánh giá trong 7 ngày'),el('p','tool-muted','Chuỗi ôn tập: '+stats.streak+' ngày. Chấm cùng một câu nhiều lần sẽ tăng số lượt, không tăng số câu riêng biệt.'),activity);
  }
  render(storage.getAllProgress());
  window.addEventListener('study:progress',e=>render(e.detail.allProgress),{signal:dialog.signal});
  return dialog;
}
