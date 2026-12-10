const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..'),out=process.env.ELIX_SCREENSHOT_DIR||'/tmp/elix-update-recovery';fs.mkdirSync(out,{recursive:true});
const current=JSON.parse(fs.readFileSync(path.join(root,'release.json'))).version,previous='fixture-previous';
const mime={'.html':'text/html','.js':'text/javascript','.json':'application/json','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webmanifest':'application/manifest+json'};
async function scenario(browser,kind){
 let phase='old',attempts=0,fault=true;
 const server=http.createServer((req,res)=>{const u=new URL(req.url,'http://fixture.invalid'),rel=decodeURIComponent(u.pathname).replace(/^\/ELIX\//,'')||'index.html',file=path.resolve(root,rel);if(!file.startsWith(root+'/'))return res.writeHead(404).end();
  if(phase==='new'&&rel==='elix-t1d.js'){attempts++;if(fault&&(kind==='persistent'||attempts<=2))return res.writeHead(503,{'Cache-Control':'no-store'}).end('Temporary test failure');}
  try{let body=fs.readFileSync(file);if(phase==='old'&&['.js','.json','.html'].includes(path.extname(file))){let s=body.toString().split(current).join(previous);if(rel==='sw.js'){const a=s.indexOf('// Keep the old worker active'),b=s.indexOf("self.addEventListener('activate'",a);assert.ok(a>=0&&b>a);s=s.slice(0,a)+"self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));\n"+s.slice(b);}body=Buffer.from(s);}res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'}).end(body);}catch{res.writeHead(404).end();}
 });await new Promise(r=>server.listen(0,'127.0.0.1',r));const base=`http://127.0.0.1:${server.address().port}/ELIX/`,ctx=await browser.newContext(),p=await ctx.newPage();p.setDefaultTimeout(60000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 try{
  await p.goto(base+'#/lab/t1d-stages');await p.waitForSelector('elix-t1d');await p.waitForFunction(()=>navigator.serviceWorker.controller?.state==='activated');await p.reload();await p.waitForSelector('elix-t1d');assert.equal(await p.locator('.header-release').innerText(),'α '+previous);
  await p.evaluate(async()=>{localStorage.setItem('pharma-favs','["CHEMBL1743078"]');localStorage.setItem('elix-academy-progress','{"sessions":3}');await caches.open('another-app-preserved');});
  await p.evaluate(async()=>{window.updateStates=[];const r=await navigator.serviceWorker.getRegistration();r.addEventListener('updatefound',()=>{const w=r.installing;w.addEventListener('statechange',()=>window.updateStates.push(w.state));});});
  phase='new';await p.evaluate(async()=>{await(await navigator.serviceWorker.getRegistration()).update();});
  if(kind==='persistent'){
   await p.waitForFunction(()=>window.updateStates.includes('redundant'));assert.equal(attempts,3);assert.equal(await p.locator('.elix-update-banner').count(),0);const keys=await p.evaluate(()=>caches.keys());assert.ok(keys.includes('elix@/ELIX/::'+previous));assert.ok(!keys.includes('elix@/ELIX/::'+current));
   await ctx.setOffline(true);await p.reload();await p.waitForSelector('elix-t1d');assert.equal(await p.locator('.header-release').innerText(),'α '+previous);await ctx.setOffline(false);fault=false;await p.evaluate(async()=>{await(await navigator.serviceWorker.getRegistration()).update();});
  }
  await p.waitForSelector('.elix-update-banner');assert.equal(attempts,kind==='persistent'?4:3);await Promise.all([p.waitForNavigation({waitUntil:'load'}),p.locator('.elix-update-banner button').click()]);await p.waitForSelector('elix-t1d');assert.equal(await p.locator('.header-release').innerText(),'α '+current);
  assert.deepEqual(await p.evaluate(()=>[localStorage.getItem('pharma-favs'),localStorage.getItem('elix-academy-progress')]),['["CHEMBL1743078"]','{"sessions":3}']);const keys=await p.evaluate(()=>caches.keys());assert.ok(!keys.includes('elix@/ELIX/::'+previous));assert.ok(keys.includes('elix@/ELIX/::'+current));assert.ok(keys.includes('another-app-preserved'));
  await ctx.setOffline(true);await p.reload();await p.waitForSelector('elix-t1d');assert.equal(await p.locator('.header-release').innerText(),'α '+current);assert.deepEqual(errors,[]);
  return{kind,attempts,passed:true,realServiceWorker:true,fixturePreviousInstaller:'cache.addAll',partialCacheRemoved:kind==='persistent',oldClientKeptUsable:kind==='persistent',sameScriptRetryRecovered:kind==='persistent',dataPreserved:true,offlineAfterUpdate:true,foreignCachePreserved:true};
 }catch(e){await p.screenshot({path:out+'/'+kind+'-failure.png'}).catch(()=>{});throw e;}finally{await ctx.close();await new Promise(r=>server.close(r));}
}
(async()=>{const b=await chromium.launch();try{const results=[];for(const kind of['transient','persistent'])results.push(await scenario(b,kind));fs.writeFileSync(out+'/report.json',JSON.stringify({passed:true,version:current,results},null,2));console.log('UPDATE_RECOVERY_PASS');}finally{await b.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
