const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{
 const {THYROID_REPLACEMENT_BATCH:batch}=await import('../elix-thyroid-replacement-batch.js');
 const base=process.env.ELIX_BASE_URL||'http://127.0.0.1:8765/',out=process.env.ELIX_THYROID_REPLACEMENT_OUTPUT||'/tmp/elix-audit/thyroid-replacement';fs.mkdirSync(out,{recursive:true});
 const browser=await chromium.launch(),errors=[],matrix=[];
 try{
  const context=await browser.newContext({serviceWorkers:'block',reducedMotion:'reduce'}),page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
  for(const width of [1440,768,390,320])for(const theme of ['dark','light'])for(const drug of batch.drugs){
   const profile=batch.profiles.find(p=>p.applicableMoleculeIds.includes(drug.chembl));
   await page.setViewportSize({width,height:1000});await page.goto(base+'#/molecule/'+drug.chembl);await page.waitForSelector(`[data-pk-context="${profile.id}"]`);
   if(await page.locator('body').getAttribute('data-theme')!==theme)await page.locator('[data-act="theme"]').click();
   await page.locator('[data-ev="expand-all"]').click();await page.waitForSelector(`[data-reviewed-pk="${profile.id}"]`);
   assert.equal(await page.locator('.ev-heading h1').innerText(),drug.name);assert.equal(await page.locator('[data-pk-metric]').count(),6);
   for(const [field,m] of Object.entries(profile.metrics))assert.equal(await page.locator(`[data-pk-metric="${field}"] .ev-pk-value`).innerText(),m.summary);
   const synthesis=page.locator(`[data-batch-pharmacology="${drug.id}"]`);assert.equal(await synthesis.count(),1);
   for(const ref of drug.references){const source=batch.sources.find(s=>s.id===ref.id);assert.equal(await synthesis.locator(`a[href="${source.url}"]`).count(),1);}
   assert.doesNotMatch(await page.locator('.content').innerText(),/undefined|NaN|\[object Object\]/);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),drug.id+' overflow '+width);
   if((width===1440&&theme==='dark')||(width===390&&theme==='light')){
    await page.locator(`[data-reviewed-pk="${profile.id}"]`).screenshot({path:out+`/${drug.id}-pk-${width}.png`,style:'.topbar,.elix-skip{visibility:hidden!important}'});
    await synthesis.screenshot({path:out+`/${drug.id}-summary-${width}.png`,style:'.topbar,.elix-skip{visibility:hidden!important}'});
   }
   await synthesis.locator('a[href="#/receptors/THR"]').focus();await page.keyboard.press('Enter');await page.waitForSelector('.rx-heading h1');
   assert.match(await page.locator('.rx-heading').innerText(),/nucleari/i);assert.equal(await page.locator('.rx-cascade span').count(),5);assert.equal(await page.locator('.rx-drugs a').count(),2);await page.locator('.rx-drugs a[href="#/drug/'+drug.id+'"]').click();await page.waitForSelector('[data-pk-context="'+profile.id+'"]');await page.goto(base+'#/receptors/THR');await page.waitForSelector('.rx-cascade');
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   if((width===1440&&theme==='dark')||(width===390&&theme==='light'))await page.screenshot({path:out+`/target-${width}.png`,fullPage:true});
   await page.locator('a[href="#/textbook/terapia-tiroidea"]').click();await page.waitForSelector('[data-section="dati-di-prodotto-t4-t3"]');
   const section=page.locator('[data-section="dati-di-prodotto-t4-t3"]');assert.match(await section.innerText(),/biodisponibilità assoluta/);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   if((width===1440&&theme==='dark')||(width===390&&theme==='light'))await section.screenshot({path:out+`/section-${width}.png`,style:'.topbar,.elix-skip{visibility:hidden!important}'});
   matrix.push({drug:drug.id,width,theme,fields:6});
  }
  for(const [query,id] of [['Levotiroxina','CHEMBL1624'],['Levothyroxine','CHEMBL1624'],['Liotironina','CHEMBL1544'],['Liothyronine','CHEMBL1544']]){
   await page.goto(base+'#/home');await page.waitForSelector('.eli-coverage dd');await page.locator('[data-act="search-open"]').click();await page.locator('#global-search').fill(query);await page.waitForSelector(`#search-overlay a[href="#/molecule/${id}"]`);await page.locator(`#search-overlay a[href="#/molecule/${id}"]`).first().click();await page.waitForSelector(`[data-ev-section="${id}:mechanism"]`);
  }
  await page.goto(base+'#/home');await page.waitForSelector('.eli-coverage dd');
  assert.deepEqual((await page.locator('.eli-coverage dd').allTextContents()).map(x=>Number(x.replace(/[^0-9]/g,''))),[4230,174,103,79]);
  for(const [width,theme] of [[1440,'dark'],[390,'light']]){await page.setViewportSize({width,height:1000});if(await page.locator('body').getAttribute('data-theme')!==theme)await page.locator('[data-act="theme"]').click();await page.locator('.bl-release').screenshot({path:out+`/home-${width}.png`,style:'.topbar,.elix-skip{visibility:hidden!important}'});}
  for(const drug of batch.drugs){await page.goto(base+'#/home');await page.locator('.bl-release-archive summary').click();await page.locator('.bl-release a[href="#/molecule/'+drug.chembl+'"]').click();await page.waitForSelector('[data-pk-context]');}
  for(const id of ['CHEMBL2103741','CHEMBL1201119']){await page.goto(base+'#/molecule/'+id);await page.locator('[data-ev="expand-all"]').click();assert.equal(await page.locator('[data-reviewed-pk]').count(),0);}
  await context.close();
  const offline=await browser.newContext(),q=await offline.newPage();q.on('pageerror',e=>errors.push(e.message));await q.goto(base+'#/home');await q.waitForSelector('.eli-coverage dd');await q.waitForFunction(()=>!!navigator.serviceWorker.controller);await offline.setOffline(true);
  for(const drug of batch.drugs){await q.goto(base+'#/molecule/'+drug.chembl);await q.reload();await q.locator('[data-ev="expand-all"]').click();await q.waitForSelector('[data-reviewed-pk]');assert.equal(await q.locator('[data-pk-metric]').count(),6);}
  await q.goto(base+'#/receptors/THR');await q.waitForSelector('.rx-cascade');await q.goto(base+'#/textbook/terapia-tiroidea');await q.waitForSelector('[data-section="dati-di-prodotto-t4-t3"]');assert.equal(await q.evaluate(async()=>{const r=await fetch('./data/thyroid-replacement-reading.json').then(r=>r.json());return r.newUniqueTextPages}),0);await offline.close();
  assert.deepEqual(errors,[]);const report={passed:true,base,matrix,bilingualSearch:true,sourceLinks:true,keyboard:true,offline:true,saltIsolation:true,linkedTargetAndChapter:true,errors};fs.writeFileSync(out+'/report.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
