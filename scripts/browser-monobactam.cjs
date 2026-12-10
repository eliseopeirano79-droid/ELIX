const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{
 const wallSectionCount=(await import('../elix-theory-cell-wall.js')).THEORY_CELL_WALL.sections.length;
 const base=process.env.ELIX_BASE_URL||'http://127.0.0.1:8765/',out=process.env.ELIX_MONO_OUTPUT||'/tmp/elix-audit/monobactam';fs.mkdirSync(out,{recursive:true});
 const browser=await chromium.launch(process.env.ELIX_BROWSER_CHANNEL?{channel:process.env.ELIX_BROWSER_CHANNEL}:{}),errors=[],matrix=[];
 const expected={aztreonam:{none:[false,false],kpc:[true,false],ndm:[false,false],both:[true,false]},meropenem:{none:[false,false],kpc:[true,false],ndm:[true,true],both:[true,true]}};
 try{
 const ctx=await browser.newContext({serviceWorkers:'block',reducedMotion:'reduce'}),p=await ctx.newPage();p.setDefaultTimeout(45000);p.on('pageerror',e=>errors.push(e.message));
 for(const width of [1440,768,390,320])for(const theme of ['dark','light']){
  await p.setViewportSize({width,height:1100});await p.goto(base+'#/receptors/PBP_BACTERIAL');await p.waitForSelector('elix-monobactam');await p.waitForLoadState('networkidle');
  if(await p.locator('body').getAttribute('data-theme')!==theme)await p.locator('[data-act="theme"]').click();
  for(const [pair,conditions] of Object.entries(expected)){
   await p.locator('[data-mono-pair="'+pair+'"]').focus();await p.keyboard.press('Enter');assert.equal(await p.locator('[data-mono-pair="'+pair+'"]').getAttribute('aria-pressed'),'true');
   for(const [enzymes,outcomes] of Object.entries(conditions))for(let on=0;on<2;on++){
    await p.locator('[data-mono-enzymes="'+enzymes+'"]').click();const toggle=p.locator('[data-mono-action="toggle"]');if(await toggle.getAttribute('aria-pressed')!==String(!!on))await toggle.click();
    assert.equal(await p.locator('[data-mono-status]').innerText(),'1 / 3');assert.ok(await p.locator('[data-mono-action="previous"]').isDisabled());
    for(let i=0;i<2;i++)await p.locator('[data-mono-action="next"]').click();assert.ok(await p.locator('[data-mono-action="next"]').isDisabled());
    assert.equal(await p.locator('.mono-interrupted').count(),outcomes[on]?1:0);assert.match(await p.locator('[data-mono-result]').innerText(),outcomes[on]?/Resta una via/:/Nessuna idrolisi/);
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));assert.ok(await p.locator('.mono-lab,.mono-diagram').evaluateAll(es=>es.every(e=>e.scrollWidth<=e.clientWidth+1)));
    if([1440,390].includes(width)&&enzymes==='both'&&on)await p.locator('.mono-lab').screenshot({path:out+'/'+pair+'-'+width+'-'+theme+'.png',style:'.topbar,.elix-skip{visibility:hidden!important}'});
   }
  }
  await p.locator('[data-mono-answer="wrong"]').click();assert.match(await p.locator('[data-mono-feedback]').innerText(),/Rivedi/);await p.locator('[data-mono-answer="right"]').focus();await p.keyboard.press('Enter');assert.match(await p.locator('[data-mono-feedback]').innerText(),/Esatto/);
  matrix.push({width,theme,comparisons:16,states:48,keyboard:true,quiz:true,noOverflow:true});
 }
 await p.locator('[data-mono-action="reset"]').click();await p.locator('[data-mono-action="play"]').click();await p.locator('[data-mono-action="play"]').click();assert.equal(await p.evaluate(()=>document.querySelector('elix-monobactam').timer),null);
 await p.locator('[data-mono-action="play"]').click();await p.waitForFunction(()=>document.querySelector('elix-monobactam').step===2);assert.equal(await p.evaluate(()=>document.querySelector('elix-monobactam').timer),null);
 await p.locator('[data-mono-action="play"]').click();await p.evaluate(()=>window.leavingMono=document.querySelector('elix-monobactam'));await p.goto(base+'#/home');await p.waitForSelector('.bl-release');assert.equal(await p.evaluate(()=>window.leavingMono.timer),null);await p.waitForSelector('.eli-coverage dd');assert.deepEqual((await p.locator('.eli-coverage dd').allTextContents()).map(x=>Number(x.replace(/[^0-9]/g,''))),[4232,180,107,79]);
 await p.route('**/data/catalog.json',async r=>{await new Promise(x=>setTimeout(x,1300));await r.continue();});await p.goto(base+'#/receptors/PBP_BACTERIAL');await p.locator('[data-mono-pair="meropenem"]').click();await p.locator('[data-mono-enzymes="ndm"]').click();await p.waitForLoadState('networkidle');assert.equal(await p.locator('[data-mono-enzymes="ndm"]').getAttribute('aria-pressed'),'true');await p.unroute('**/data/catalog.json');
 for(const [name,id] of [['Avibactam','CHEMBL1689063'],['Vaborbactam','CHEMBL3317857'],['Aztreonam','CHEMBL158']]){
  await p.locator('[data-act="search-open"]').click();await p.locator('#global-search').fill(name);await p.locator('#global-results a[href="#/molecule/'+id+'"]').first().click();await p.waitForSelector('#search-overlay',{state:'hidden'});await p.locator('[data-ev="expand-all"]').click();assert.match(await p.locator('#elix-main').innerText(),new RegExp(name,'i'));if(id!=='CHEMBL3317857'){await p.waitForSelector('[data-pk-metric]');assert.equal(await p.locator('[data-pk-metric]').count(),6);}
  await p.locator('#elix-main').screenshot({path:out+'/card-'+name+'.png',style:'.topbar,.elix-skip{visibility:hidden!important}'});
 }
 await p.goto(base+'#/textbook/antibiotici-beta-lattamici');await p.waitForSelector('[data-section]');assert.equal(await p.locator('[data-section]').count(),wallSectionCount);for(const id of ['monobattami-coespressione','monobattami-limiti-modello','monobattami-prodotto-esposizione']){await p.locator('[data-section="'+id+'"] [data-theory-source]').first().click();assert.match(await p.evaluate(()=>document.activeElement.id),/^source-/);}await ctx.close();
 const off=await browser.newContext(),q=await off.newPage();q.on('pageerror',e=>errors.push(e.message));await q.goto(base+'#/home');await q.waitForFunction(()=>!!navigator.serviceWorker.controller);await off.setOffline(true);
 for(const route of ['receptors/PBP_BACTERIAL','molecule/CHEMBL1689063','molecule/CHEMBL3317857','molecule/CHEMBL158','textbook/antibiotici-beta-lattamici']){await q.goto(base+'#/'+route,{waitUntil:'domcontentloaded'});await q.reload({waitUntil:'domcontentloaded'});await q.waitForSelector('h1');if(route.startsWith('receptors')){await q.locator('[data-mono-action="toggle"]').click();await q.locator('[data-mono-action="next"]').click();await q.locator('[data-mono-action="next"]').click();assert.match(await q.locator('[data-mono-result]').innerText(),/Nessuna idrolisi/);}if(route.startsWith('molecule')){await q.locator('[data-ev="expand-all"]').click();assert.ok((await q.locator('#elix-main').innerText()).length>300);}if(route.startsWith('textbook')){await q.waitForSelector('[data-section]');assert.equal(await q.locator('[data-section]').count(),wallSectionCount);}}
 await off.close();assert.deepEqual(errors,[]);const report={passed:true,base,matrix,newSummaries:2,expandedSummaries:1,newPKContexts:2,chapterSections:wallSectionCount,offline:true,playPause:true,autoStop:true,cleanup:true,slowCatalogPreservesInteraction:true,searches:3,errors};fs.writeFileSync(out+'/report.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
