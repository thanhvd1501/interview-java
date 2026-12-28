// Headless Edge/Chrome, clean temporary profile, local production files. Node >=22.
// No browser driver, personal profile, network service or extra npm package needed.
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { mkdtemp, readFile, stat, realpath, rm, lstat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { resolve, join, sep, extname, basename, dirname } from 'node:path';
import { tmpdir } from 'node:os';
export const sleep = ms => new Promise(r=>setTimeout(r,ms));
export async function serveBuild(dist,base='/cv/') {
  dist=resolve(dist);
  if (!existsSync(join(dist,'index.html'))) throw Error('Production build missing at '+dist);
  const mime={'.html':'text/html;charset=utf-8','.json':'application/json','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.woff2':'font/woff2','.woff':'font/woff','.png':'image/png','.md':'text/plain;charset=utf-8'};
  const server=createServer(async (req,res)=>{
    try {
      const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
      if(!pathname.startsWith(base)) throw Error();
      const file=resolve(dist,pathname.slice(base.length)||'index.html');
      if(!file.startsWith(dist+sep)||!(await stat(file)).isFile()) throw Error();
      res.writeHead(200,{'content-type':mime[extname(file)]||'application/octet-stream','cache-control':'no-store'});
      res.end(await readFile(file));
    } catch {res.writeHead(404);res.end();}
  });
  await new Promise((r,j)=>server.listen(0,'127.0.0.1',r).on('error',j));
  const url='http://127.0.0.1:'+server.address().port+base;
  const closeServer=()=>{server.closeAllConnections();server.close()};
  return {url,close:closeServer};
}
export async function launch(dist,base='/cv/') {
  const local=await serveBuild(dist,base), url=local.url;
  const path=[process.env.BROWSER_BIN,'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe','/usr/bin/chromium','/usr/bin/google-chrome','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p=>p&&existsSync(p));
  if (!path) {local.close();throw Error('Set BROWSER_BIN to a Chromium executable');}
  const profile=await mkdtemp(join(tmpdir(),'interview-ui-smoke-'));
  const child=spawn(path,['--headless=new','--disable-gpu','--no-first-run','--disable-extensions','--disable-sync','--disable-component-update','--disable-background-networking','--disable-default-apps','--remote-debugging-address=127.0.0.1','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore',windowsHide:true});
  let ws,closed=false;
  const exited=new Promise(r=>{child.once('exit',r);child.once('error',r)});
  async function shutdown(command) {
    if(closed)return;closed=true;
    if(command) try{await Promise.race([command('Browser.close'),sleep(600)])}catch{}
    ws?.close();
    await Promise.race([exited,sleep(500)]);
    if(child.exitCode===null&&child.signalCode===null){child.kill();await Promise.race([exited,sleep(750)])}
    local.close();
    try {
      const [root,actual,attrs]=await Promise.all([realpath(tmpdir()),realpath(profile),lstat(profile)]);
      // Only delete the checked, direct child mkdtemp created in this invocation.
      if(dirname(actual)===root && actual===join(root,basename(profile)) && /^interview-ui-smoke-[A-Za-z0-9]{6}$/.test(basename(actual)) && attrs.isDirectory() && !attrs.isSymbolicLink()){
        await rm(actual,{recursive:true,force:true,maxRetries:4,retryDelay:150});
      }
    }catch(e){if(e.code!=='ENOENT')console.warn('Temporary browser profile cleanup deferred:',e.code)}
  }
  try {
    let port; for(let i=0;i<100&&!port;i++){try {port=(await readFile(join(profile,'DevToolsActivePort'),'utf8')).split('\n')[0].trim()}catch{await sleep(100)}}
    if (!port) throw Error('Cannot start isolated headless browser: '+(child.exitCode??'timeout'));
    const version=await (await fetch('http://127.0.0.1:'+port+'/json/version')).json();
    const tabs=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
    const target=tabs.find(t=>t.type==='page'&&t.url==='about:blank'); if(!target)throw Error('Missing isolated tab');
    ws=new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});
    let seq=0;
    const pending=new Map(),errors=[];
    ws.onmessage=({data})=>{let v=JSON.parse(data);if(v.id){const p=pending.get(v.id);if(p){pending.delete(v.id);v.error?p.reject(Error(v.error.message)):p.resolve(v.result)}}else if(v.method==='Runtime.exceptionThrown'){errors.push(v.params.exceptionDetails.exception?.description||v.params.exceptionDetails.text)}};
    function command(method,params={}){return new Promise((resolve,reject)=>{const id=++seq;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}))})}
    async function evaluate(js){const r=await command('Runtime.evaluate',{expression:js,awaitPromise:true,returnByValue:true}); if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text); return r.result.value}
    async function wait(js,timeout=6000){const end=Date.now()+timeout; do {try{const v=await evaluate(js);if(v)return v}catch(e){if(!/context|document|target|not defined/i.test(e.message))throw e}await sleep(28)}while(Date.now()<end);throw Error('Timeout waiting for '+js)}
    async function size(width,height=840){await command('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false})}
    async function navigate(hash=''){await command('Page.navigate',{url:url+hash});await wait('location.href === '+JSON.stringify(url+hash)+' && document.readyState !== "loading"')}
    async function key(key,code=key,opts={}){const kc=({Enter:13,Escape:27,Space:32,Tab:9,ArrowDown:40,ArrowUp:38})[code]||key.charCodeAt(0);for(const type of ['keyDown','keyUp']) await command('Input.dispatchKeyEvent',{type,key,code,windowsVirtualKeyCode:kc,nativeVirtualKeyCode:kc,...opts})}
    async function click(selector) {
      // A center hit after two stable animation frames prevents clicking through
      // an expanding accordion or moving popover. Never call HTMLElement.click().
      const pt=await evaluate(`(async()=>{let prev,stable=0;const end=performance.now()+1400;
        while(performance.now()<end){
          const e=document.querySelector(${JSON.stringify(selector)});
          if(e){e.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
            const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
            const hit=document.elementFromPoint(x,y);
            stable=hit&&e.contains(hit)&&prev&&Math.abs(x-prev.x)<.5&&Math.abs(y-prev.y)<.5?stable+1:0;
            prev={x,y};if(stable>=2)return prev;}
          await new Promise(r=>requestAnimationFrame(r));}
        return null})()`);
      if(!pt)throw Error('No stable visible click target: '+selector);
      for(const type of ['mousePressed','mouseReleased'])await command('Input.dispatchMouseEvent',{type,...pt,button:'left',clickCount:1});
    }
    await command('Page.enable');await command('Runtime.enable');await command('Network.enable');await command('Network.setBlockedURLs',{urls:['https://*','http://fonts.*']});
    return {url,port:Number(port),command,evaluate,wait,click,size,navigate,key,version:version.Browser,errors,screenshot:async()=>Buffer.from((await command('Page.captureScreenshot',{format:'png',captureBeyondViewport:false})).data,'base64'),close:()=>shutdown(command)};
  }catch(e){await shutdown();throw e}
}