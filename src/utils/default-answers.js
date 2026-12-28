// Loading a question should not require the home screen to parse hundreds of chunk-loader functions.
const files = import.meta.glob('../data/answers/**/*.md', {query:'?raw', import:'default'});
export async function loadDefaultAnswer(path) {
  return files[path] ? files[path]() : null;
}
