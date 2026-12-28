import { storage } from '../utils/storage.js';
import { createAnswerViewer } from './answer-viewer.js';
import { openDialog, el, button } from './dialog.js';

/** One draft and one rendering pipeline on desktop or mobile. */
export function openAnswerEditor({question,onSaved,trigger}) {
  let initial='',textarea=null,viewer=null,timer,saveBtn,copyBtn,feedback,pane,confirmation=null;
  let loadGeneration=0,dirty=false;
  const draftKey='interview_prep_editor_draft:'+question.id;
  const dialog=openDialog({title:'Chỉnh sửa đáp án',className:'editor-dialog',trigger,onRequestClose:requestClose,onClosed:()=>{
    ++loadGeneration;clearTimeout(timer);viewer?.destroy();confirmation?.close();
  }});
  function remember() {
    try {
      if(dirty) sessionStorage.setItem(draftKey,JSON.stringify({source:initial,text:textarea.value}));
      else sessionStorage.removeItem(draftKey);
    } catch { /* The open textarea remains the authoritative draft. */ }
  }
  function forget() {try {sessionStorage.removeItem(draftKey);} catch { /* May be disabled. */ }}
  function requestClose() {
    if (!dirty) {dialog.close();return;}
    if(confirmation) return;
    confirmation=openDialog({title:'Lưu thay đổi trước khi đóng?',className:'confirm-dialog',onClosed:()=>{confirmation=null;}});
    const row=el('div','tool-actions');
    row.append(button('Lưu và đóng',()=>{confirmation.close();save();},'tool-primary'),button('Bỏ thay đổi',()=>{confirmation.close();forget();dirty=false;dialog.close();}),button('Tiếp tục sửa',()=>confirmation.close()));
    confirmation.body.append(el('p','tool-lead','Bản đang soạn khác với đáp án đã lưu.'),row);
  }
  function save() {
    if (!textarea || !dialog.isTop()) return;
    clearTimeout(timer);
    if (!dirty) {forget();dialog.close(); return;}
    const text=textarea.value;
    const ok=storage.setAnswer(question.id,text);
    if(!ok) {
      feedback.textContent='Không lưu được đáp án. Bản nháp vẫn còn ở đây: sao chép nội dung hoặc thử lưu lại.';
      feedback.classList.add('tool-error');saveBtn.textContent='Thử lưu lại';copyBtn.hidden=false;
      remember();dialog.announce(feedback.textContent);renderPreview();return;
    }
    dirty=false;forget();dialog.close();onSaved?.(text);
    // Status survives unmount of the editor; don't announce success on a quota failure.
    window.dispatchEvent(new CustomEvent('study:notice',{detail:'Đã lưu đáp án trên trình duyệt này.'}));
  }
  let previewVersion=0;
  async function renderPreview() {
    if(!textarea || !dialog.element.open) return;
    const version=++previewVersion;
    try {
      if(!viewer) viewer=createAnswerViewer(pane,textarea.value,{title:question.text,full:true});
      else viewer.update(textarea.value);
      await viewer.ready;
    } catch {
      if(version!==previewVersion || !dialog.element.open) return;
      viewer?.destroy();viewer=null;
      pane.replaceChildren(el('p','tool-error','Chưa thể dựng bản xem trước. Nội dung đang soạn vẫn được giữ nguyên.'));
    }
  }
  function changes() {
    dirty=textarea.value!==initial;
    if(!feedback.classList.contains('tool-error')) feedback.textContent=dirty?'Có thay đổi chưa lưu.':'Đáp án chưa thay đổi.';
    remember();clearTimeout(timer);timer=setTimeout(renderPreview,180);
  }
  function build(text) {
    initial=text;
    const host=dialog.body;host.replaceChildren();
    const questionName=el('p','editor-question',question.text);
    const note=el('p','tool-muted','Bản sửa chỉ lưu trên trình duyệt này.');
    const grid=el('div','editor-grid');grid.dataset.tab='write';
    const tabs=el('div','editor-tabs');tabs.setAttribute('aria-label','Chế độ trình sửa');
    const write=el('section','editor-column editor-write'), preview=el('section','editor-column editor-read');
    const writeHeading=el('h3','editor-subhead','Soạn Markdown'),readHeading=el('h3','editor-subhead','Xem trước');
    write.append(writeHeading);preview.append(readHeading);
    const a=button('Soạn',()=>switchTab('write')),b=button('Xem trước',()=>switchTab('read'));
    function switchTab(id) {
      grid.dataset.tab=id;a.setAttribute('aria-pressed',id==='write');b.setAttribute('aria-pressed',id==='read');
      if(id==='read'){clearTimeout(timer);renderPreview();}
    }
    a.setAttribute('aria-pressed','true');b.setAttribute('aria-pressed','false');tabs.append(a,b);
    const bar=el('div','editor-format');bar.setAttribute('role','group');bar.setAttribute('aria-label','Định dạng Markdown');
    textarea=el('textarea','editor-textarea');textarea.setAttribute('aria-label','Nội dung đáp án Markdown');textarea.spellcheck=false;textarea.value=text;
    const templates=[
      ['B','In đậm','**','**','nội dung'],['I','In nghiêng','*','*','nội dung'],['<>','Mã trong dòng','`','`','code'],
      ['{ }','Khối mã','\n```java\n','\n```\n','// Java'],['H','Tiêu đề','\n## ','','Tiêu đề'],
      ['•','Danh sách','\n- ','','Mục'],['1.','Danh sách đánh số','\n1. ','','Mục'],
      ['>','Trích dẫn','\n> ','','Trích dẫn'],['▦','Bảng','','','\n| Cột A | Cột B |\n|---|---|\n| A | B |\n'],
      ['⇢','Sơ đồ Mermaid','\n```mermaid\n','\n```\n','flowchart LR\n  A --> B']
    ];
    for(const [symbol,label,before,after,sample] of templates) {
      const control=button(symbol,()=>{
        const from=textarea.selectionStart,to=textarea.selectionEnd,selected=textarea.value.slice(from,to)||sample;
        textarea.setRangeText(before+selected+after,from,to,'end');
        textarea.setSelectionRange(from+before.length,from+before.length+selected.length);
        textarea.focus();changes();
      },'format-button');control.title=label;control.setAttribute('aria-label',label);bar.append(control);
    }
    textarea.addEventListener('input',changes);
    pane=el('div','editor-preview');
    write.append(bar,textarea);preview.append(pane);grid.append(write,preview);
    const footer=el('div','editor-footer'),actions=el('div','tool-actions');
    feedback=el('p','tool-muted','Ctrl/Cmd + S để lưu.');feedback.setAttribute('role','status');
    saveBtn=button('Lưu đáp án',save,'tool-primary');
    copyBtn=button('Sao chép bản nháp',async()=>{
      const value=textarea.value;try{await navigator.clipboard.writeText(value);feedback.textContent='Đã sao chép bản nháp.';}
      catch {switchTab('write');textarea.focus();textarea.select();feedback.textContent='Đã chọn bản nháp. Nhấn Ctrl/Cmd + C để sao chép.';}
    });copyBtn.hidden=true;
    actions.append(copyBtn,button('Hủy',requestClose),saveBtn);footer.append(feedback,actions);
    host.append(questionName,note,tabs,grid,footer);
    // Restore a scoped tab draft only when its original answer still matches.
    try{
      const draft=JSON.parse(sessionStorage.getItem(draftKey)||'null');
      if(draft?.source===text && typeof draft.text==='string' && draft.text!==text) {
        textarea.value=draft.text;dirty=true;feedback.textContent='Đã khôi phục bản nháp chưa lưu của câu này.';
      }
    }catch{ /* Invalid draft never supersedes the saved answer. */ }
    renderPreview();textarea.focus({preventScroll:true});
  }
  async function load() {
    const token=++loadGeneration;
    dialog.body.replaceChildren(el('p','tool-muted','Đang tải đáp án…'));
    let text;
    try {text=await storage.getAnswer(question.id);} catch {text=null;}
    if(token!==loadGeneration || !dialog.element.open) return;
    if(typeof text==='string') build(text);
    else dialog.body.replaceChildren(el('p','tool-error','Chưa tải được đáp án gốc. Hãy thử lại để tránh ghi đè ngoài ý muốn.'),button('Thử tải lại',load));
  }
  dialog.element.addEventListener('keydown',e=>{
    if(dialog.isTop() && (e.ctrlKey || e.metaKey) && e.key.toLowerCase()==='s') {e.preventDefault();e.stopPropagation();save();}
  });
  load();
  return dialog;
}
