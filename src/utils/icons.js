/** Geometric 24px line icons. Only constant, trusted SVG content is emitted here. */
const shapes = {
  java: '<path d="M12 2c3 3-5 4.3-1 7m3-5c1.8 1.7-3.6 2.7-1 4.7M4 10h13v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM17 11h1.5a1.8 1.8 0 0 1 0 3.6H17M3 20h17M6 18.5h11"/>',
  nodes:'<circle cx="12" cy="5" r="3"/><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/><path d="M10.5 8 6.6 15m6.9-7 3.9 7M8 18h8"/>',
  threads:'<path d="M3 6h3c5 0 5 12 12 12h3m-4-4 4 4-4 3M3 18h3c5 0 5-12 12-12h3m-4-3 4 3-4 4"/>',
  stream:'<path d="M3 6h11M3 11h7m-7 5h10m4-12 3 3-3 3m-3-3h6m-4 8 3 3-3 3m-5-3h8"/>',
  leaf:'<path d="M20 4C9 4 3 8 4 15c1 6 11 6 14-1 1.5-3.2 1.9-6.4 2-10ZM4.4 20c3-5 7-7.5 11-10"/>',
  cloud:'<path d="M6 18a4.6 4.6 0 0 1-1.2-9A7.3 7.3 0 0 1 19 10.4a3.9 3.9 0 1 1 .6 7.6H6Z"/>',
  database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
  shield:'<path d="M12 3l8 3v6c0 4.5-3 7.5-8 9-5-1.5-8-4.5-8-9V6z"/>',
  message:'<path d="M20 15a3 3 0 0 1-3 3H9l-5 3v-3a3 3 0 0 1-2-3V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3ZM6 8h10M6 12h7"/>',
  test:'<path d="M9 3h6M10 3v6l-5.5 9A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-3L14 9V3M8 15h8"/>',
  gauge:'<path d="M4 18a9 9 0 1 1 16 0M12 12l5-4M6 16h1m4-9V6m6 10h1"/>',
  warn:'<path d="M10.4 4.5a1.85 1.85 0 0 1 3.2 0l8.1 14a1.85 1.85 0 0 1-1.6 2.8H3.9a1.85 1.85 0 0 1-1.6-2.8zM12 9v4m0 4h.01"/>',
  server:'<rect x="3" y="3" width="18" height="7" rx="1.5"/><rect x="3" y="14" width="18" height="7" rx="1.5"/><path d="M6 6.5h.01m0 11h.01M10 6.5h8m-8 11h8"/>',
  cube:'<path d="m12 2.5 9 5v9l-9 5-9-5v-9Zm0 9.9 9-4.9M12 12.4 3 7.5m9 4.9v9.1"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  people:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M17 6a3 3 0 0 1 0 6m1 3a5 5 0 0 1 3 4v1"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
  flame:'<path d="M13 3c1.5 5-4.5 6.6-4 11-1.5-.3-2.5-1.7-2.7-3.6C.8 17.5 5.6 22 12 22c6.3 0 9.4-5.1 7-10.8-1.1-2.7-3.4-5-6-8.2Z"/>',
  home:'<path d="m3 10 9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',

  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  book: '<path d="M3 4.5c3.1-1 6.2-.8 9 1.1 2.8-1.9 5.9-2.1 9-1.1v14c-3.1-1-6.2-.8-9 1.1-2.8-1.9-5.9-2.1-9-1.1zM12 5.6v14"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5ZM3.5 12l8.5 4.7 8.5-4.7M3.5 16.4l8.5 4.6 8.5-4.6"/>',
  cards: '<rect x="4" y="7" width="14" height="13" rx="2"/><path d="M8 4h11a2 2 0 0 1 2 2v10M8 13h6"/>',
  chart: '<path d="M4 4v16h16M8 16v-4m5 4V7m5 9v-6"/>',
  moon: '<path d="M20.5 13a8.5 8.5 0 0 1-9.4-9.5A8.6 8.6 0 1 0 20.5 13Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M19 5l-1.4 1.4M6.4 17.6 5 19"/>',
  'arrow-right': '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  'arrow-left': '<path d="M20 12H5m6-6-6 6 6 6"/>',
  'chevron-right': '<path d="m9 5 7 7-7 7"/>',
  'chevron-down': '<path d="m5 9 7 7 7-7"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  check: '<path d="m5 12 4.5 4.5L19 7"/>', review: '<path d="M4 10a8 8 0 1 1 .7 6M4 4v6h6"/>',
  learning: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17Z" fill="currentColor" stroke="none"/>',
  circle: '<circle cx="12" cy="12" r="8.5"/>',
  code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="m7 9 3 3-3 3m6 0h4"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 3v3m6-3v3M9 18v3m6-3v3m3-12h3m-3 6h3M3 9h3m-3 6h3"/>',
  workflow: '<rect x="3" y="3" width="7" height="6" rx="1"/><rect x="14" y="15" width="7" height="6" rx="1"/><path d="M6.5 9v7a2 2 0 0 0 2 2H14M14 6h5m-2.5-2.5L19 6l-2.5 2.5"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m8 16 2.8-5.2L16 8l-2.8 5.2Z"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.6"/><circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none"/>',
  file: '<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
  folder: '<path d="M3 7V5a1 1 0 0 1 1-1h5l2.5 3H20a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  filter: '<path d="M4 6h16M7 12h10m-7 6h4"/>', close: '<path d="m6 6 12 12M18 6 6 18"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  expand: '<path d="M14 4h6v6m0-6-7 7m-3 9H4v-6m0 6 7-7"/>',
  edit: '<path d="m5 15 10-10 4 4L9 19l-5 1zM13 7l4 4"/>',
  monitor: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M9 21h6m-3-4v4"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
};
export function icon(name, size = 20) {
  const s = Number.isFinite(size) ? size : 20;
  return '<svg aria-hidden="true" focusable="false" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' + (shapes[name] || '') + '</svg>';
}
export function shortTitle(title) {
  return String(title || '').replace(/^Thẻ\s+\d+\s*[-–—:]\s*/i, '').replace(/^\d+[.)]\s+/, '');
}
export const groupVisual = {
  card_1: ['code','sky','Nền tảng Java và hệ sinh thái backend.'],
  card_2: ['workflow','teal','Chẩn đoán và xử lý tình huống vận hành.'],
  card_5: ['cpu','ocean','Từ nguyên lý mô hình đến hệ thống AI.'],
  card_6: ['layers','blue','Luyện tư duy cho các vòng phỏng vấn.'],
  card_3: ['compass','amber','Lên kế hoạch và chuẩn bị câu chuyện.'],
  card_4: ['target','steel','Thể hiện góc nhìn và kinh nghiệm senior.'],
};
const categoryIcons = {
  java_core:'java',collections:'nodes',jvm:'cpu',concurrency:'threads',streams:'stream',spring:'leaf',rest_api:'cloud',database:'database',jpa:'layers',
  microservices:'cloud',kafka:'nodes',caching:'database',security:'shield',testing:'test',observability:'gauge',system_design:'workflow',coding:'terminal',patterns:'grid',
  behavioral:'people',deep_dive:'search',docker_cicd:'cube',nosql:'database'
};
export function topicSymbol(section = {}) {
  if (typeof section.icon === 'string' && Object.hasOwn(shapes,section.icon)) return section.icon;
  const c = section.category || '';
  if (categoryIcons[c]) return categoryIcons[c];
  const key = c + ' ' + (section.title || '').toLowerCase();
  for (const [pattern,name] of [
    [/java/,'java'], [/db|sql|database|cache|redis|data inconsistency/,'database'],
    [/memory|cpu|model|fundamentals/,'cpu'],[/thread|concurrency/,'threads'],
    [/kafka|\bmq\b|rag|integration|agent/,'nodes'],[/security|auth/,'shield'],
    [/arch|sysdesign|system_design|distributed|design/,'workflow'],
    [/latency|perf|observability|alert/,'gauge'],[/release|deploy|k8s|container|docker/,'cube'],
    [/api|external/,'cloud'],[/time|batch|scheduler/,'clock'],[/failure|5xx/,'warn'],
    [/logging|file|document|\bcv\b|career/,'file'],[/leader|behavior|customer|ownership/,'people'],
    [/coding|code|algorithm/,'terminal'],[/review|quality|decision|runbook/,'check'],[/case|story|interview|communication/,'message'],
    [/production/,'server'],
  ]) if (pattern.test(key)) return name;
  return section.id?.startsWith('c3') || section.id?.startsWith('c4') ? 'book' : 'layers';
}
export function topicIcon(section, size = 20) { return icon(topicSymbol(section), size); }

