import { readFile, readdir } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { markdownSearchText } from '../src/utils/search-markdown.js';

export async function buildSearchIndex(directory) {
  const corpus = {};
  const files = (await readdir(directory)).filter(f => f.endsWith('.md')).sort();
  // Bound open handles even when building larger collections.
  for (let i = 0; i < files.length; i += 12) {
    const part = files.slice(i, i + 12);
    const texts = await Promise.all(part.map(f => readFile(resolve(directory, f), 'utf8')));
    part.forEach((f, j) => { corpus[f.slice(0, -3)] = markdownSearchText(texts[j]); });
  }
  return JSON.stringify({ version: 1, answers: corpus });
}

/** Build in memory: no generated copy checked in, no eager corpus import in the page. */
export function studySearchIndex() {
  const id = 'virtual:study-search-index', virtual = '\0' + id;
  let config, dir, devIndex;
  return {
    name: 'study-full-text-index',
    configResolved(c) { config = c; dir = resolve(config.root, 'src/data/answers'); },
    resolveId(source) { return source === id ? virtual : null; },
    configureServer(server) {
      server.watcher.on('all', (_, path) => {
        if (resolve(path).startsWith(dir + sep) && path.endsWith('.md')) devIndex = null;
      });
      server.middlewares.use(async (req, res, next) => {
        const path = (req.url || '').split('?')[0];
        if (path !== config.base + '__study-search.json' && path !== '/__study-search.json') return next();
        try {
          devIndex ??= buildSearchIndex(dir);
          const json = await devIndex;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control','no-store');
          res.end(json);
        } catch (error) {
          devIndex = null;
          next(error);
        }
      });
    },
    async load(source) {
      if (source !== virtual) return null;
      if (config.command === 'serve') return "export default import.meta.env.BASE_URL + '__study-search.json'";
      const ref = this.emitFile({ type: 'asset', name: 'study-search.json', source: await buildSearchIndex(dir) });
      return 'export default import.meta.ROLLUP_FILE_URL_' + ref;
    },
  };
}
