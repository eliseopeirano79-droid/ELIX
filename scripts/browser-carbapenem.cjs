const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{
 const wallSectionCount=(await import('../elix-theory-cell-wall.js')).THEORY_CELL_WALL.sections.length;
 const {CARB_CASES:cases}=await import('../elix-carbapenem.js');
 const base=process.env.ELIX_BASE_URL||'http://127.0.0.1:8765/',out=process.env.ELIX_CARB_OUTPUT||'/tmp/elix-audit/carbapenem';fs.mkdirSync(out,{recursive:true});
 const browser=await chromium.launch(process.env.ELIX_BROWSER_CHANNEL?{channel:process.env.ELIX_BROWSER_CHANNEL}:{}),errors=[],matrix=[];
 try{
 const ctx=await browser.newContext({serviceWorkers:'block',reducedMotion:'reduce'}),p=await ctx.newPage();p.setDefaultTimeout(45000);p.on('pageerror',e=>errors.push(e.message));
 for(const width of [1440,768,390,320])for(const theme of ['dark','light']){
  await p.setViewportSize({width,height:1100});await p.goto(base+'#/receptors/PBP_BACTERIAL');await p.waitForSelector('elix-carbapenem');await p.waitForLoadState('networkidle');
  if(await p.locator('body').getAttribute('data-theme')!==theme)await p.locator('[data-act="theme"]').click();
  for(const [key,c] of Object.entries(cases)){
   await p.locator('[data-carb-case="'+key+'"]').focus();await p.keyboard.press('Enter');assert.equal(await p.locator('[data-carb-case="'+key+'"]').getAttribute('aria-pressed'),'true');
   for(const [id,v] of Object.entries(c.variants)){
    await p.locator('[data-carb-variant="'+id+'"]').click();assert.match(await p.locator('[data-carb-status]').innerText(),/1 \/ 3/);
    for(let step=0;step<3;step++){assert.equal(await p.locator('.carb-diagram svg').getAttribute('aria-label'),v.steps[step]);if(step<2)await p.locator('[data-carb-action="next"]').click();}
    assert.ok(await p.locator('[data-carb-action="next"]').isDisabled());if(id==='ndm')assert.match(await p.locator('.carb-diagram').innerText(),/Nessuna inibizione/);if(id==='kpc')assert.doesNotMatch(await p.locator('.carb-diagram').innerText(),/Nessuna inibizione/);assert.equal(await p.locator('[data-carb-links] a').count(),v.ids.length);
    for(let i=0;i<v.ids.length;i++)assert.equal(await p.locator('[data-carb-links] a').nth(i).getAttribute('href'),'#/molecule/'+v.ids[i]);
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));assert.ok(await p.locator('.carb-lab,.carb-diagram').evaluateAll(es=>es.every(e=>e.scrollWidth<=e.clientWidth+1)));
    if([1440,390].includes(width)&&['dhp','ndm','combined'].includes(id))await p.locator('.carb-lab').screenshot({path:out+'/'+id+'-'+width+'-'+theme+'.png',style:'.topbar,.elix-skip{visibility:hidden!important}'});
   }
   await p.locator('[data-carb-answer="wrong"]').click();assert.match(await p.locator('[data-carb-feedback]').innerText(),/Rivedi/);await p.locator('[data-carb-answer="right"]').focus();await p.keyboard.press('Enter');assert.match(await p.locator('[data-carb-feedback]').innerText(),/Esatto/);
  }
  matrix.push({width,theme,variants:8,steps:24,keyboard:true,quiz:true,noOverflow:true});
 }
 await p.locator('[data-carb-action="reset"]').click();await p.locator('[data-carb-action="play"]').click();await p.locator('[data-carb-action="play"]').click();assert.equal(await p.evaluate(()=>document.querySelector('elix-carbapenem').timer),null);
 await p.locator('[data-carb-action="play"]').click();await p.waitForFunction(()=>document.querySelector('elix-carbapenem').step===2);assert.equal(await p.evaluate(()=>document.querySelector('elix-carbapenem').timer),null);
 await p.locator('[data-carb-action="play"]').click();await p.evaluate(()=>window.leavingCarb=document.querySelector('elix-carbapenem'));await p.goto(base+'#/home');await p.waitForSelector('.bl-release');assert.equal(await p.evaluate(()=>window.leavingCarb.timer),null);assert.ok(await p.locator('.bl-release a[href="#/receptors/PBP_BACTERIAL"]').count());await p.waitForSelector('.eli-coverage dd');assert.deepEqual((await p.locator('.eli-coverage dd').allTextContents()).map(x=>Number(x.replace(/[^0-9]/g,''))),[4231,175,104,79]);
 await p.route('**/data/catalog.json',async r=>{await new Promise(x=>setTimeout(x,1300));await r.continue();});await p.goto(base+'#/receptors/PBP_BACTERIAL');await p.locator('[data-carb-case="valproate"]').click();await p.locator('[data-carb-variant="combined"]').click();await p.waitForLoadState('networkidle');assert.equal(await p.locator('[data-carb-variant="combined"]').getAttribute('aria-pressed'),'true');await p.unroute('**/data/catalog.json');
 for(const [id,name] of [['CHEMBL148','Imipenem'],['CHEMBL766','Cilastatina'],['CHEMBL3112741','Relebactam'],['CHEMBL1359','Ertapenem'],['CHEMBL127','Meropenem']]){await p.goto(base+'#/molecule/'+id);await p.locator('[data-ev="expand-all"]').click();assert.match(await p.locator('#elix-main').innerText(),new RegExp(name,'i'));if(id==='CHEMBL1359'||id==='CHEMBL127'){await p.waitForSelector('[data-pk-metric]');assert.equal(await p.locator('[data-pk-metric]').count(),6);assert.match(await p.locator('#elix-main').innerText(),id==='CHEMBL1359'?/38%/:/70%/);}}
 for(const [query,id] of [['Imipenem','CHEMBL148'],['Cilastatina','CHEMBL766'],['Relebactam','CHEMBL3112741'],['Ertapenem','CHEMBL1359']]){await p.locator('[data-act="search-open"]').click();await p.locator('#global-search').fill(query);await p.locator('#global-results a[href="#/molecule/'+id+'"]').first().click();await p.waitForSelector('#search-overlay',{state:'hidden'});}
 await p.goto(base+'#/textbook/antibiotici-beta-lattamici');await p.waitForSelector('[data-section]');assert.equal(await p.locator('[data-section]').count(),wallSectionCount);for(const id of ['carbapenemi-tre-enzimi','carbapenemi-spettro-pk','carbapenemi-valproato','carbapenemi-stabilita']){await p.locator('[data-section="'+id+'"] [data-theory-source]').first().click();assert.match(await p.evaluate(()=>document.activeElement.id),/^source-/);}await ctx.close();
 const off=await browser.newContext(),q=await off.newPage();q.on('pageerror',e=>errors.push(e.message));await q.goto(base+'#/home');await q.waitForFunction(()=>!!navigator.serviceWorker.controller);await off.setOffline(true);
 for(const route of ['receptors/PBP_BACTERIAL','molecule/CHEMBL148','molecule/CHEMBL766','molecule/CHEMBL3112741','molecule/CHEMBL1359','molecule/CHEMBL127','textbook/antibiotici-beta-lattamici']){await q.goto(base+'#/'+route,{waitUntil:'domcontentloaded'});await q.reload({waitUntil:'domcontentloaded'});await q.waitForSelector('h1');if(route.startsWith('receptors')){await q.locator('[data-carb-case="valproate"]').click();await q.locator('[data-carb-action="next"]').click();assert.match(await q.locator('[data-carb-status]').innerText(),/2 \/ 3/);}if(route.startsWith('molecule')){await q.locator('[data-ev="expand-all"]').click();assert.ok((await q.locator('#elix-main').innerText()).length>300);}if(route.startsWith('textbook')){await q.waitForSelector('[data-section]');assert.equal(await q.locator('[data-section]').count(),wallSectionCount);}}
 await off.close();assert.deepEqual(errors,[]);const report={passed:true,base,matrix,newSummaries:4,expandedSummaries:1,newPKContexts:2,chapterSections:wallSectionCount,offline:true,playPause:true,autoStop:true,cleanup:true,slowCatalogPreservesInteraction:true,searches:4,errors};fs.writeFileSync(out+'/report.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
