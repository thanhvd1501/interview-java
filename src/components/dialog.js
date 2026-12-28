import '../styles/tools.css';

const stack = [];
let sequence = 0;
let previousOverflow;

export function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}

export function button(text, handler, cls = '') {
  const b = el('button', 'tool-button ' + cls, text);
  b.type = 'button';
  b.addEventListener('click', handler);
  return b;
}

/** Native modal lifecycle: inert document, one close action, native focus containment. */
export function openDialog({title, className = '', onRequestClose, onClosed, trigger = document.activeElement}) {
  const element = el('dialog', 'study-dialog ' + className);
  const heading = el('h2', '', title);
  heading.id = 'study-dialog-title-' + (++sequence);
  heading.tabIndex = -1;
  element.setAttribute('aria-labelledby', heading.id);
  const header = el('div', 'study-dialog-head');
  const closeButton = button('', () => requestClose(), 'tool-close');
  closeButton.setAttribute('aria-label','Đóng');
  closeButton.title = 'Đóng';
  closeButton.innerHTML = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m6 6 12 12M18 6 6 18"/></svg>';
  header.append(heading,closeButton);
  const body = el('div','study-dialog-body');
  const live = el('div','tool-status-sr');
  live.setAttribute('role','status');
  live.setAttribute('aria-live','polite');
  element.append(header,body,live);
  document.body.append(element);
  const controller = new AbortController();
  let cleaned = false;
  const api = {element,body,heading,close,requestClose,announce:(text)=>{live.textContent=text;},isTop:()=>stack.at(-1) === api,signal:controller.signal};
  if (!stack.length) {
    previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
  }
  stack.push(api);
  function requestClose() {
    if (!api.isTop() || cleaned) return;
    if (onRequestClose) onRequestClose(api); else close();
  }
  function cleanup() {
    if (cleaned) return;
    cleaned = true;
    controller.abort();
    const idx = stack.indexOf(api);
    if (idx !== -1) stack.splice(idx,1);
    element.remove();
    if (!stack.length) document.documentElement.style.overflow = previousOverflow || '';
    if (trigger?.isConnected && (!stack.length || stack.at(-1).element.contains(trigger))) {
      trigger.focus({preventScroll:true});
    }
    onClosed?.();
  }
  function close() {
    if (cleaned) return;
    if (element.open) element.close();
    cleanup();
  }
  element.addEventListener('cancel', (e) => {e.preventDefault(); requestClose();});
  element.addEventListener('close', cleanup);
  element.addEventListener('keydown', e => {
    if (e.key !== 'Tab' || !api.isTop()) return;
    const targets = [...element.querySelectorAll('button,select,input,textarea,summary,a[href],[tabindex]')]
      .filter(n => n.tabIndex >= 0 && !n.disabled && n.getClientRects().length && !n.closest('[inert]'));
    if (!targets.length) { e.preventDefault(); heading.focus(); return; }
    const current = document.activeElement;
    if (e.shiftKey && (current === targets[0] || !targets.includes(current))) {
      e.preventDefault(); targets.at(-1).focus();
    } else if (!e.shiftKey && current === targets.at(-1)) {
      e.preventDefault(); targets[0].focus();
    }
  });
  // A pointer which started inside a form and finishes outside should not dismiss it.
  let downOutside = false;
  const outside = e => {
    const r = element.getBoundingClientRect();
    return e.target === element && (e.clientX < r.left || e.clientX >= r.right || e.clientY < r.top || e.clientY >= r.bottom);
  };
  element.addEventListener('pointerdown',e=>{downOutside=outside(e);});
  element.addEventListener('click',e=>{if(downOutside && outside(e))requestClose();downOutside=false;});
  element.showModal();
  heading.focus({preventScroll:true});
  return api;
}
