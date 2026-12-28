/** Rendering shared by the reader, flashcards and the editor. */
import { Marked } from 'marked';
import DOMPurify from 'dompurify';
import katex from 'katex';
import markedKatex from 'marked-katex-extension';
import 'katex/dist/katex.min.css';
import hljs from 'highlight.js/lib/core';
import java from 'highlight.js/lib/languages/java';
import sql from 'highlight.js/lib/languages/sql';
import javascript from 'highlight.js/lib/languages/javascript';
import json from 'highlight.js/lib/languages/json';
import xml from 'highlight.js/lib/languages/xml';
import bash from 'highlight.js/lib/languages/bash';
import yaml from 'highlight.js/lib/languages/yaml';
import 'highlight.js/styles/github-dark.min.css';

for (const [name, language] of Object.entries({java, sql, javascript, json, xml, bash, yaml})) {
  hljs.registerLanguage(name, language);
}
const escape = text => String(text ?? '').replace(/[&<>"']/g, ch =>
  ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[ch]);
const plainTags = /^<\/?(?:br|sub|sup|kbd|mark|small|del|u|b|i|strong|em)\s*\/?>$/i;
const md = new Marked({gfm:true}, markedKatex({throwOnError:false, trust:false}));
md.use({
  extensions: [{
    name:'readerDisplayMath', level:'block',
    start(src) { return src.match(/(?:^|\n) {0,3}\$\$/)?.index; },
    tokenizer(src) {
      const m = /^ {0,3}\$\$([\s\S]*?)\$\$[ \t]*(?=\r?\n|$)(?:\r?\n)?/.exec(src);
      if (m) return {type:'readerDisplayMath', raw:m[0], text:m[1].replace(/^[ \r\n]+|[ \r\n]+$/g,'')};
    },
    renderer(token) {
      const raw = token.text;
      try {
        // Legacy source contains form feeds and tabs where LaTeX escapes were lost.
        if (/[\u0000-\u0008\u000b-\u001f]|\t(?:ext|imes)\b/.test(raw.replace(/\r\n/g,'\n')))
          throw Error('invalid control character');
        return '<div class="reader-math" tabindex="0" aria-label="Công thức">' +
          katex.renderToString(raw,{displayMode:true,throwOnError:true,trust:false}) + '</div>';
      } catch {
        return '<details class="reader-math-error"><summary>Không thể hiển thị công thức · Xem nguồn</summary><pre>' +
          escape(raw) + '</pre></details>';
      }
    }
  }],
  renderer:{
    html({text}) { return plainTags.test(text.trim()) ? text : escape(text); },
    code({text,lang}) {
      const language = (lang || '').split(/\s/)[0].slice(0,50);
      if (language.toLowerCase() === 'mermaid') {
        return '<figure class="reader-diagram"><figcaption><span>Sơ đồ</span>' +
          '<button type="button" data-reader-zoom disabled>Phóng to</button></figcaption>' +
          '<div class="reader-diagram-image" aria-live="polite">Đang chuẩn bị sơ đồ…</div>' +
          '<details class="reader-source"><summary>Xem mã nguồn</summary><pre><code>' +
          escape(text) + '</code></pre></details></figure>';
      }
      let highlighted = escape(text);
      if (language && hljs.getLanguage(language)) {
        try { highlighted = hljs.highlight(text,{language,ignoreIllegals:true}).value; } catch { /* plain source */ }
      }
      return '<div class="reader-code"><div class="reader-code-head"><span>' + escape(language || 'Văn bản') +
        '</span><button type="button" data-reader-copy>Sao chép</button></div><pre tabindex="0"><code class="hljs">' +
        highlighted + '</code></pre></div>';
    }
  }
});
export async function renderMarkdown(content) {
  if (!content) return '';
  const html = await md.parse(String(content));
  return DOMPurify.sanitize(html,{
    FORBID_TAGS:['script','style','form','iframe','object','embed','video','audio'],
    ADD_ATTR:['encoding'], // Keep KaTeX's MathML annotation for accessible reading.
  });
}

let engine, themeInEngine, renderSerial = 0, queue = Promise.resolve();
function appTheme() { return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'default'; }
async function draw(figure, theme, ticket) {
  const target = figure.querySelector('.reader-diagram-image');
  const current = () => figure.isConnected && figure.dataset.request === ticket && appTheme() === theme;
  if (!current()) return;
  let stage;
  try {
    const { default:mermaid } = await (engine ||= import('mermaid').catch(err => {engine = null; throw err;}));
    if (!current()) return;
    if (themeInEngine !== theme) {
      const dark = theme === 'dark';
      // Mermaid's default light theme introduces lavender nodes. Use a blue palette in both modes;
      // keep semantic series, text and borders distinguishable on the reading surface.
      const themeVariables = dark ? {
        darkMode:true, background:'#172536', mainBkg:'#12354d', primaryColor:'#12354d',
        primaryTextColor:'#f1f5f9', primaryBorderColor:'#38bdf8', lineColor:'#93c5fd',
        secondaryColor:'#153b32', secondaryTextColor:'#ecfdf5', secondaryBorderColor:'#34d399',
        tertiaryColor:'#422711', tertiaryTextColor:'#ffedd5', tertiaryBorderColor:'#fdba74',
        textColor:'#f1f5f9', clusterBkg:'#192b3d', clusterBorder:'#55718d',
      } : {
        darkMode:false, background:'#ffffff', mainBkg:'#e0f2fe', primaryColor:'#e0f2fe',
        primaryTextColor:'#0c4a6e', primaryBorderColor:'#0284c7', lineColor:'#475569',
        secondaryColor:'#ecfdf5', secondaryTextColor:'#14532d', secondaryBorderColor:'#059669',
        tertiaryColor:'#fff7ed', tertiaryTextColor:'#7c2d12', tertiaryBorderColor:'#c2410c',
        textColor:'#172033', clusterBkg:'#f8fafc', clusterBorder:'#64748b',
      };
      mermaid.initialize({startOnLoad:false,theme:'base',themeVariables,securityLevel:'strict',suppressErrorRendering:true,
        htmlLabels:false,flowchart:{htmlLabels:false},fontFamily:'Inter, system-ui, sans-serif'});
      themeInEngine = theme;
    }
    stage = document.createElement('div');
    stage.className = 'reader-diagram-stage';
    stage.setAttribute('aria-hidden','true');
    figure.append(stage);
    const source = figure.querySelector('.reader-source code').textContent;
    const {svg} = await mermaid.render('prep-chart-' + ticket,source,stage);
    if (!current()) return;
    target.innerHTML = svg; // strict Mermaid SVG, no callbacks or user HTML injected
    const rendered = target.querySelector('svg');
    if (rendered) {
      rendered.setAttribute('role','img');
      if (!rendered.getAttribute('aria-label') && !rendered.getAttribute('aria-labelledby')) rendered.setAttribute('aria-label','Sơ đồ minh họa');
    }
    const zoom = figure.querySelector('[data-reader-zoom]');
    zoom.disabled = false;
  } catch {
    if (!current()) return;
    target.textContent = 'Không thể dựng sơ đồ. Bạn vẫn có thể xem mã nguồn bên dưới.';
    figure.querySelector('.reader-source').open = true;
    figure.querySelector('[data-reader-zoom]').disabled = true;
  } finally { stage?.remove(); }
}
/** Does not load Mermaid when the visible material does not contain any diagrams. */
export async function initMermaidDiagrams(container) {
  const theme = appTheme(), jobs = [];
  for (const figure of container.querySelectorAll('figure.reader-diagram')) {
    if (figure.closest('[hidden]') || !figure.isConnected || figure.dataset.drawTheme === theme) continue;
    const ticket = String(++renderSerial);
    figure.dataset.drawTheme = theme;
    figure.dataset.request = ticket;
    queue = queue.then(() => draw(figure,theme,ticket)).catch(() => {});
    jobs.push(queue);
  }
  await Promise.all(jobs);
}
