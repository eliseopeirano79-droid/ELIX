const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{
 const {THYROID_SYNTHESIS_BATCH:batch}=await import('../elix-thyroid-synthesis-batch.js');
 const {THYROID_DRUGS,THYROID_CAUSES,thyroidSynthesis}=await import('../elix-thyroid-synthesis.js');
 const base=process.env.ELIX_BASE_URL||'http://127.0.0.1:8765/',out=process.env.ELIX_THYROID_SYNTHESIS_OUTPUT||'/tmp/elix-audit/thyroid-synthesis';fs.mkdirSync(out,{recursive:true});
 const browser=await chromium.launch(),errors=[],matrix=[],drugMatrix=[];
 try{
 const ctx=await browser.newContext({serviceWorkers:'block'}),p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));
 for(const width of [1440,768,390,320])for(const theme of ['dark','light']){
  await p.setViewportSize({width,height:1000});await p.goto(base+'#/lab/thyroid-synthesis');await p.waitForSelector('[data-ts-drug]');
  if(await p.locator('body').getAttribute('data-theme')!==theme)await p.locator('[data-act=theme]').click();
  for(const drug of Object.keys(THYROID_DRUGS))for(const cause of Object.keys(THYROID_CAUSES)){
   await p.locator('[data-ts-drug]').selectOption(drug);await p.locator('[data-ts-cause]').selectOption(cause);
   for(let step=0;step<4;step++){
    const state=thyroidSynthesis(drug,cause,step);await p.locator(`[data-ts-node="${step}"]`).click();
    assert.equal(await p.locator('[data-ts-title]').innerText(),state.title);assert.equal(await p.locator('[data-ts-description]').innerText(),state.description);
    assert.equal(await p.locator('[data-ts-node][aria-pressed=true]').count(),1);assert.match(await p.locator('[data-ts-state="2"]').innerText(),/riserva presente/);
    assert.equal((await p.locator('[data-ts-state="3"]').innerText()).includes('ridotta'),drug==='ptu');
    assert.equal(await p.locator('elix-thyroid-synthesis').getAttribute('data-inhibited'),String(drug!=='reference'));
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`overflow ${width}/${drug}/${cause}`);
   }
   matrix.push({width,theme,drug,cause,steps:4});
  }
  if((width===1440&&theme==='dark')||(width===390&&theme==='light')){
   await p.locator('[data-ts-drug]').selectOption('carbimazole');await p.locator('[data-ts-cause]').selectOption('synthesis');await p.locator('[data-ts-node="2"]').click();
   await p.locator('.ts-map').screenshot({path:out+`/map-${width}.png`,style:'.topbar,.elix-skip{visibility:hidden!important}'});
   await p.locator('.ts-caption').screenshot({path:out+`/caption-${width}.png`,style:'.topbar,.elix-skip{visibility:hidden!important}'});
   await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:out+`/lab-${width}.png`});
  }
 }
 await p.locator('[data-ts-node="0"]').focus();await p.keyboard.press('Enter');assert.equal(await p.locator('[data-ts-back]').isDisabled(),true);
 await p.locator('[data-ts-next]').focus();await p.keyboard.press('Enter');assert.match(await p.locator('[data-ts-number]').innerText(),/Passaggio 2/);
 await p.locator('[data-ts-answer=no]').click();assert.match(await p.locator('[data-ts-feedback]').innerText(),/Esatto/);
 await p.locator('[data-ts-reset]').click();await p.locator('[data-ts-play]').click();await p.waitForFunction(()=>document.querySelector('elix-thyroid-synthesis').step===1);await p.locator('[data-ts-play]').click();assert.equal(await p.locator('[data-ts-play]').getAttribute('aria-pressed'),'false');
 await p.emulateMedia({reducedMotion:'reduce'});await p.locator('[data-ts-play]').click();assert.equal(await p.locator('.ts-node[aria-pressed=true] .ts-flow').evaluate(el=>getComputedStyle(el).animationName),'none');
 await p.locator('[data-ts-cause]').selectOption('destructive');assert.equal(await p.evaluate(()=>document.querySelector('elix-thyroid-synthesis').timer),null);
 await p.locator('[data-ts-play]').click();await p.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'));});assert.equal(await p.evaluate(()=>document.querySelector('elix-thyroid-synthesis').timer),null);await p.evaluate(()=>delete document.hidden);
 await p.locator('[data-ts-play]').click();await p.evaluate(()=>window.departingThyroid=document.querySelector('elix-thyroid-synthesis'));await p.goto(base+'#/home');await p.waitForSelector('.bl-release');assert.equal(await p.evaluate(()=>window.departingThyroid.timer),null);
 await p.waitForSelector('.eli-coverage dd');assert.deepEqual((await p.locator('.eli-coverage dd').allTextContents()).map(x=>Number(x.replace(/[^0-9]/g,''))),[4232,183,110,78]);
 for(const [width,theme] of [[1440,'dark'],[390,'light']]){await p.setViewportSize({width,height:1000});if(await p.locator('body').getAttribute('data-theme')!==theme)await p.locator('[data-act=theme]').click();await p.locator('.bl-release').screenshot({path:out+`/home-${width}.png`,style:'.topbar,.elix-skip{visibility:hidden!important}'});}
 await p.locator('.bl-release-archive > summary').click();await p.locator('.bl-release-archive a[href="#/lab/thyroid-synthesis"]').click();await p.waitForSelector('.ts-map');
 for(const width of [1440,768,390,320])for(const theme of ['dark','light'])for(const drug of batch.drugs){
  await p.setViewportSize({width,height:1000});await p.goto(base+'#/molecule/'+drug.chembl);await p.waitForSelector('.ev-heading h1');if(await p.locator('body').getAttribute('data-theme')!==theme)await p.locator('[data-act=theme]').click();await p.locator('[data-ev=expand-all]').click();await p.waitForSelector(`[data-batch-pharmacology="${drug.id}"]`);
  assert.equal(await p.locator('.ev-heading h1').innerText(),drug.name);assert.equal(await p.locator('[data-pk-metric]').count(),drug.id==='propiltiouracile'?6:0);
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));const profile=batch.profiles.find(x=>x.applicableMoleculeIds.includes(drug.chembl));if(profile)for(const [field,m]of Object.entries(profile.metrics))assert.equal(await p.locator(`[data-pk-metric="${field}"] .ev-pk-value`).innerText(),m.summary);drugMatrix.push({drug:drug.id,width,theme,pkFields:profile?6:0});
  if((width===1440&&theme==='dark')||(width===390&&theme==='light'))await p.locator(`[data-batch-pharmacology="${drug.id}"]`).screenshot({path:out+`/${drug.id}-${width}.png`,style:'.topbar,.elix-skip{visibility:hidden!important}'});
  if(profile&&((width===1440&&theme==='dark')||(width===390&&theme==='light')))await p.locator('[data-reviewed-pk]').screenshot({path:out+`/ptu-pk-${width}.png`,style:'.topbar,.elix-skip{visibility:hidden!important}'});
  await p.locator(`[data-batch-pharmacology="${drug.id}"] a[href="#/lab/thyroid-synthesis"]`).click();await p.waitForSelector('.ts-map');
 }
 for(const [query,id] of [['Metimazolo','CHEMBL1515'],['Tiamazolo','CHEMBL1515'],['Methimazole','CHEMBL1515'],['Carbimazolo','CHEMBL508102'],['Propiltiouracile','CHEMBL1518']]){
  await p.goto(base+'#/home');await p.waitForSelector('.eli-coverage dd');await p.locator('[data-act=search-open]').click();await p.locator('#global-search').fill(query);await p.waitForSelector(`#search-overlay a[href="#/molecule/${id}"]`);await p.locator(`#search-overlay a[href="#/molecule/${id}"]`).first().click();await p.waitForSelector(`[data-ev-section="${id}:mechanism"]`);
 }
 await p.setViewportSize({width:390,height:1000});await p.goto(base+'#/receptors/TPO');await p.waitForSelector('.rx-cascade');assert.match(await p.locator('.rx-heading').innerText(),/Enzima/i);for(const d of batch.drugs)assert.equal(await p.locator(`.rx-drugs a[href="#/drug/${d.id}"]`).count(),1);await p.screenshot({path:out+'/target-390.png',fullPage:true});
 await p.locator('a[href="#/lab/thyroid-synthesis"]').click();await p.waitForSelector('.ts-map');await p.locator('.ts-links a[href="#/textbook/terapia-tiroidea"]').click();await p.waitForSelector('[data-section=tionamidi-sintesi-riserva-conversione]');await p.locator('[data-section=tionamidi-sintesi-riserva-conversione]').screenshot({path:out+'/section-390.png',style:'.topbar,.elix-skip{visibility:hidden!important}'});await p.locator('[data-section=tionamidi-sintesi-riserva-conversione] a[href="#/lab/thyroid-synthesis"]').click();await p.waitForSelector('.ts-map');await ctx.close();
 const off=await browser.newContext(),q=await off.newPage();q.on('pageerror',e=>errors.push(e.message));await q.goto(base+'#/home');await q.waitForFunction(()=>!!navigator.serviceWorker.controller);await off.setOffline(true);
 await q.goto(base+'#/lab/thyroid-synthesis');await q.reload();await q.waitForSelector('.ts-map');await q.locator('[data-ts-drug]').selectOption('ptu');await q.locator('[data-ts-node="3"]').click();assert.match(await q.locator('[data-ts-description]').innerText(),/riduce anche/);
 for(const d of batch.drugs){await q.goto(base+'#/molecule/'+d.chembl);await q.reload();await q.locator('[data-ev=expand-all]').click();await q.waitForSelector(`[data-batch-pharmacology="${d.id}"]`);}
 await q.goto(base+'#/receptors/TPO');await q.reload();await q.waitForSelector('.rx-cascade');await q.goto(base+'#/textbook/terapia-tiroidea');await q.waitForSelector('[data-section=tionamidi-sintesi-riserva-conversione]');assert.equal(await q.evaluate(()=>fetch('./data/thyroid-synthesis-reading.json').then(r=>r.json()).then(r=>r.newUniqueTextPages)),0);await off.close();
 assert.deepEqual(errors,[]);const report={passed:true,base,configurations:matrix.length,states:matrix.length*4,matrix,drugMatrix,keyboard:true,playPause:true,reducedMotion:true,stopOnHiddenAndRoute:true,drugLinks:true,search:true,PKIsolation:true,offline:true,errors};fs.writeFileSync(out+'/report.json',JSON.stringify(report,null,2));console.log(JSON.stringify({passed:true,configurations:matrix.length,states:matrix.length*4,offline:true,errors}));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
