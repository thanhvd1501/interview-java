// Build a disposable metadata-rich test variant. Does not mutate questions.js,
// Markdown, canonical dist, git state or data stored in normal user profiles.
import { build } from 'vite';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const outDir=await mkdtemp(join(tmpdir(),'interview-sky-fixture-'));
let applied=false;
const fixture={
  name:'sky-blue-qa-metadata-fixture',
  enforce:'pre',
  transform(code,id){
    if(!id.replaceAll('\\','/').endsWith('/src/data/questions.js'))return;
    applied=true;
    return code+'\n'+`
const qa=questionsData.cards[0].sections[0].questions;
Object.assign(qa[0], {difficulty:'basic',tags:['OOP','Memory'],isFrequent:true,bookmarked:true});
Object.assign(qa[1], {difficulty:'medium',tags:['OOP','Hashing'],isFrequent:false});
Object.assign(qa[2], {difficulty:'advanced',tags:['String','Memory']});
Object.assign(qa[4], {difficulty:123,tags:[null,7,' '],isFrequent:'true',bookmarked:'true'});
`;
  },
  buildEnd(){if(!applied)throw Error('Optional metadata fixture was not applied')},
};
await build({plugins:[fixture],build:{outDir,emptyOutDir:false},logLevel:'error'});
console.log(outDir);