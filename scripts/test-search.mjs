import assert from 'node:assert/strict';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { performance } from 'node:perf_hooks';
import { buildSearchIndex } from './search-index.mjs';
import { foldSearch, findSearchRange } from '../src/utils/search-text.js';
import { markdownSearchText } from '../src/utils/search-markdown.js';
import { catalogTitles, prepareBody, searchCatalog } from '../src/utils/search-engine.js';
import { questionsData } from '../src/data/questions.js';

assert.equal(foldSearch('  ĐẶT \t @Transactional  ==  '), 'dat @transactional ==');
for (const [source, query, expected] of [
  ['x Đa\u0301p   a\u0301n!', 'dap an', 'Đa\u0301p   a\u0301n'],
  ['  A\t  ĐĂNG!  ', 'a dang','A\t  ĐĂNG'],
  ['a\u0301', 'a', 'a\u0301'], ['a > b && c == 1', '==','=='],
  ['s.equals() != null', 'equals()', 'equals()'],
]) {
  assert.equal(source.slice(...findSearchRange(source,query)),expected,source);
}
assert.equal(findSearchRange('<=', '=='), null);
assert.equal(foldSearch('C++'), 'c++');

const entry = (id, text) => ({id,text,titleKey:foldSearch(text)});
const entries = [entry('a','Một'),entry('b','Hai về Đa luồng'),entry('c','Ba')];
const corpus = new Map([['a',prepareBody('Khái niệm đa luồng')],['c',prepareBody('đặc biệt == với @Transactional')]]);
const edits = new Map();
const lookup = id => edits.get(id) ?? corpus.get(id);
assert.deepEqual(searchCatalog(entries,'da luong',lookup).rows.map(x=>x.id),['b','a']);
assert.deepEqual(searchCatalog(entries,'da luong',lookup,1).rows.map(x=>x.id),['b']);
assert.equal(searchCatalog(entries,'==',lookup).rows[0].matchIn, 'answer');
assert.equal(searchCatalog(entries,'@Transactional',lookup).rows[0].id,'c');
edits.set('c',prepareBody(markdownSearchText('# Bản riêng\n\nCâu **thuần** chữ: Hello \x60Foo_Bar::get()\x60!')));
assert.equal(searchCatalog(entries,'dac biet',lookup).total,0);
assert.equal(searchCatalog(entries,'cau thuan chu',lookup).rows[0].id,'c');
assert.equal(searchCatalog(entries,'foo_bar::get()',lookup).rows[0].id,'c');
edits.set('c',prepareBody('')); assert.equal(searchCatalog(entries,'cau thuan chu',lookup).total,0);

// Exercise the worker boundary without requiring a network. Finish older loads after a
// retry and a newer query to ensure neither stale results nor old defaults reappear.
{
  const oldFetch = globalThis.fetch, messages = [], pending = [];
  globalThis.self = {};
  globalThis.postMessage = msg => messages.push(msg);
  globalThis.fetch = () => new Promise((resolve,reject) => pending.push({resolve,reject}));
  try {
    await import('../src/utils/search-worker.js');
    const send = msg => globalThis.self.onmessage({data:msg});
    send({type:'init',entries,personal:{c:'cá nhân'},url:'https://example.invalid/index'});
    send({type:'query',query:'ca nhan',seq:1});
    assert.deepEqual(messages.at(-1).rows.map(r=>r.id),['c']);
    pending[0].reject(Error('Offline')); await new Promise(setImmediate);
    assert.equal(messages.at(-1).phase,'error');
    send({type:'query',query:'da luong',seq:2});
    assert.equal(messages.at(-1).rows[0].matchIn,'question');
    send({type:'retry',url:'https://example.invalid/index'}); send({type:'retry',url:'https://example.invalid/index'});
    send({type:'query',query:'worker result',seq:3});
    const response = body => ({ok:true,json:async()=>({version:1,answers:body})});
    pending[2].resolve(response({a:'worker result',c:'worker result'})); await new Promise(setImmediate);
    assert.equal(messages.at(-1).phase,'ready');
    assert.deepEqual(messages.at(-1).rows.map(r=>r.id),['a']); // personal c suppresses default
    const count = messages.length;
    pending[1].resolve(response({b:'worker result'})); await new Promise(setImmediate);
    assert.equal(messages.length,count);
    send({type:'edit',id:'a',markdown:'đã thay'});
    assert.equal(messages.at(-1).total,0);
    assert.equal(messages.at(-1).seq,3);
  } finally { globalThis.fetch = oldFetch; delete globalThis.self; delete globalThis.postMessage; }
}

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const t0 = performance.now();
const json = await buildSearchIndex(resolve(root,'src/data/answers'));
const all = JSON.parse(json).answers, titles = catalogTitles(questionsData);
assert.equal(Object.keys(all).length, titles.length);
for (const {id} of titles) assert.ok(all[id]?.length,id);
const bodyMap = new Map(Object.entries(all).map(([id,text])=>[id,prepareBody(text)]));
const samples = [];
const words = ['==','@Transactional','heap','thread','interface','annotation','spring','timeout','listen','lambda',
  'java','primitive','pool','liveness','synchronized','sao','thanh phan','b-tree','de quy','JVM','event','array',
  'dao','authentication','idempotent','deployment','dau hieu','vuot qua','null','collections'];
for (const q of words) {
  const start = performance.now();
  const hits = searchCatalog(titles,q,id => bodyMap.get(id));
  assert.ok(hits.total >= hits.rows.length && hits.rows.length <= 40);
  samples.push(performance.now() - start);
}
samples.sort((a,b) => a-b);
console.log('PASS: Unicode, punctuation, title priority, snippets, overrides, corpus coverage.');
console.log(JSON.stringify({documents:titles.length, indexBytes:Buffer.byteLength(json),
  buildAndPrepareMs:Math.round(performance.now()-t0-samples.reduce((a,b)=>a+b,0)),
  queries:samples.length,nodeCoreP95Ms:+samples[Math.ceil(samples.length*.95)-1].toFixed(1)}));
