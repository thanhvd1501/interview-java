// Five paired Lighthouse mobile navigations. Host only local builds; fonts use system fallback.
import {launch} from './browser.mjs';
import {writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const [oldDist,newDist='dist',moduleFile,output='docs/redesign-qa/lighthouse.json']=process.argv.slice(2);
if(!oldDist) throw Error('Usage: node scripts/tests/lighthouse.mjs <old dist> <new dist> [lighthouse/core/index.js] [output.json]');
const {default:lighthouse}=await import(moduleFile?pathToFileURL(resolve(moduleFile)).href:'lighthouse');
const runs={before:[],after:[]};
const median=arr=>[...arr].sort((a,b)=>a-b)[Math.floor(arr.length/2)];
for(let n=0;n<5;n++) for(const idx of (n%2?[1,0]:[0,1])) {
    const b=await launch(idx?newDist:oldDist);
    try {
    const {lhr}=await lighthouse(b.url,{
      port:b.port,logLevel:'error',output:'json',formFactor:'mobile',
      onlyAudits:['largest-contentful-paint','cumulative-layout-shift'],
      blockedUrlPatterns:['https://*'],maxWaitForLoad:20000
    });
    const lcp=lhr.audits['largest-contentful-paint'],cls=lhr.audits['cumulative-layout-shift'];
    if(!Number.isFinite(lcp?.numericValue)||!Number.isFinite(cls?.numericValue)) throw Error('Missing metric: '+JSON.stringify(lhr.runtimeError || [lcp?.errorMessage,cls?.errorMessage]));
    const label=idx?'after':'before'; const x={lcpMs:Math.round(lcp.numericValue),cls:cls.numericValue};
    runs[label].push(x);console.log(label,n+1,x);
    await writeFile(output,JSON.stringify({lighthouse:lhr.lighthouseVersion,browser:b.version,formFactor:'mobile',method:lhr.configSettings.throttlingMethod,externalHTTPS:'blocked',order:'alternating pair order; 5 cold navigations per version',runs,medians:Object.fromEntries(Object.entries(runs).filter(([,v])=>v.length).map(([label,v])=>[label,{lcpMs:median(v.map(x=>x.lcpMs)),cls:median(v.map(x=>x.cls))}]))},null,2)+'\n');
    } finally {await b.close();}
  }
