const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{
 const wallSectionCount=(await import('../elix-theory-cell-wall.js')).THEORY_CELL_WALL.sections.length;
 const base=process.env.ELIX_BASE_URL||'http://127.0.0.1:8765/',out=process.env.ELIX_ROLES_OUTPUT||'/tmp/elix-audit/inhibitor-roles';fs.mkdirSync(out,{recursive:true});
 const browser=await chromium.launch(process.env.ELIX_BROWSER_CHANNEL?{channel:process.env.ELIX_BROWSER_CHANNEL}:{}),errors=[],matrix=[];
 try{
 const ctx=await browser.newContext({serviceWorkers:'block',reducedMotion:'reduce'}),p=await ctx.newPage();p.setDefaultTimeout(45000);p.on('pageerror',e=>errors.push(e.message));
 for(const width of [1440,768,390,320])for(const theme of ['dark','light']){
  await p.setViewportSize({width,height:1100});await p.goto(base+'#/receptors/PBP_BACTERIAL');await p.waitForSelector('elix-inhibitor-roles');await p.waitForLoadState('networkidle');
  if(await p.locator('body').getAttribute('data-theme')!==theme)await p.locator('[data-act="theme"]').click();
  for(const pair of ['sulbactam','cefepime']){
   await p.locator('[data-role-pair="'+pair+'"]').focus();await p.keyboard.press('Enter');assert.equal(await p.locator('[data-role-pair="'+pair+'"]').getAttribute('aria-pressed'),'true');
   for(const component of ['antibiotic','inhibitor','both'])for(const barrier of ['enzyme','mbl','target']){
    await p.locator('[data-role-components="'+component+'"]').click();await p.locator('[data-role-barrier="'+barrier+'"]').click();assert.equal(await p.locator('[data-role-status]').innerText(),'1 / 3');
    assert.ok(await p.locator('[data-role-action="previous"]').isDisabled());assert.equal(await p.locator('[data-role-result]').innerText(),'');
    for(let i=0;i<2;i++)await p.locator('[data-role-action="next"]').click();assert.ok(await p.locator('[data-role-action="next"]').isDisabled());
    assert.equal(await p.locator('.roles-at-target').count(),component==='both'&&barrier==='enzyme'?1:0);
    const expected=component==='inhibitor'?/Manca/:component==='antibiotic'||barrier==='mbl'?/idrolisi/:barrier==='target'?/bersaglio resta modificato/:/protetto/;
    assert.match(await p.locator('[data-role-result]').innerText(),expected);
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));assert.ok(await p.locator('.roles-lab,.roles-diagram').evaluateAll(es=>es.every(e=>e.scrollWidth<=e.clientWidth+1)));
    if([1440,390].includes(width)&&component==='both'&&barrier==='target')await p.locator('.roles-lab').screenshot({path:out+'/'+pair+'-'+width+'-'+theme+'.png',style:'.topbar,.elix-skip{visibility:hidden!important}'});
   }
  }
  await p.locator('[data-role-answer="wrong"]').click();assert.match(await p.locator('[data-role-feedback]').innerText(),/Rivedi/);await p.locator('[data-role-answer="right"]').focus();await p.keyboard.press('Enter');assert.match(await p.locator('[data-role-feedback]').innerText(),/Esatto/);
  matrix.push({width,theme,comparisons:18,states:54,keyboard:true,quiz:true,noOverflow:true});
 }
 await p.locator('[data-role-action="reset"]').click();await p.locator('[data-role-action="play"]').click();await p.locator('[data-role-action="play"]').click();assert.equal(await p.evaluate(()=>document.querySelector('elix-inhibitor-roles').timer),null);
 await p.locator('[data-role-action="play"]').click();await p.waitForFunction(()=>document.querySelector('elix-inhibitor-roles').step===2);assert.equal(await p.evaluate(()=>document.querySelector('elix-inhibitor-roles').timer),null);
 await p.locator('[data-role-action="play"]').click();await p.evaluate(()=>window.leavingRoles=document.querySelector('elix-inhibitor-roles'));await p.goto(base+'#/home');await p.waitForSelector('.bl-release');assert.equal(await p.evaluate(()=>window.leavingRoles.timer),null);await p.waitForSelector('.eli-coverage dd');assert.deepEqual((await p.locator('.eli-coverage dd').allTextContents()).map(x=>Number(x.replace(/[^0-9]/g,''))),[4226,144,92,83]);
 await p.locator('.bl-release-archive > summary').click(); if(!await p.locator('.bl-release a[href="#/receptors/PBP_BACTERIAL"]').isVisible())await p.locator('.bl-release-archive > summary').click();await p.locator('.bl-release a[href="#/receptors/PBP_BACTERIAL"]').click();await p.waitForSelector('elix-inhibitor-roles');await p.goto(base+'#/home');
 await p.route('**/data/catalog.json',async r=>{await new Promise(x=>setTimeout(x,1300));await r.continue();});await p.goto(base+'#/receptors/PBP_BACTERIAL');await p.locator('[data-role-pair="cefepime"]').click();await p.locator('[data-role-barrier="mbl"]').click();await p.waitForLoadState('networkidle');assert.equal(await p.locator('[data-role-barrier="mbl"]').getAttribute('aria-pressed'),'true');await p.unroute('**/data/catalog.json');
 for(const [name,id] of [['Sulbactam','CHEMBL403'],['Durlobactam','CHEMBL4298137'],['Enmetazobactam','CHEMBL4458276']]){
  await p.locator('[data-act="search-open"]').click();await p.locator('#global-search').fill(name);await p.locator('#global-results a[href="#/molecule/'+id+'"]').first().click();await p.waitForSelector('#search-overlay',{state:'hidden'});await p.locator('[data-ev="expand-all"]').click();assert.match(await p.locator('#elix-main').innerText(),new RegExp(name,'i'));assert.equal(await p.locator('[data-pk-metric]').count(),6);assert.match(await p.locator('[data-pk-metric="metabolites"]').innerText(),/Non caratterizzati/);
  await p.locator('#elix-main').screenshot({path:out+'/card-'+name+'.png',style:'.topbar,.elix-skip{visibility:hidden!important}'});
 }
 await p.goto(base+'#/textbook/antibiotici-beta-lattamici');await p.waitForSelector('[data-section]');assert.equal(await p.locator('[data-section]').count(),wallSectionCount);
 for(const id of ['inibitori-ruoli-variabili','inibitori-protezione-non-boosting','inibitori-indici-esposizione']){await p.locator('[data-section="'+id+'"] [data-theory-source]').first().click();assert.match(await p.evaluate(()=>document.activeElement.id),/^source-/);}
 await p.goto(base+'#/home');await p.waitForSelector('.bl-release');await p.locator('.bl-release > .bl-release-links a[href="#/news"]').click();await p.waitForSelector('#ev-news-query');await p.locator('#ev-news-query').fill('doxiciclina');await p.waitForSelector('[data-news-id="fda-2026-11-24-bacfenssi-colorectal"]');assert.match(await p.locator('.ev-news-card').innerText(),/composito/);assert.match(await p.locator('.ev-news-card').innerText(),/45 kg/);await ctx.close();
 const off=await browser.newContext(),q=await off.newPage();q.on('pageerror',e=>errors.push(e.message));await q.goto(base+'#/home');await q.waitForFunction(()=>!!navigator.serviceWorker.controller);await off.setOffline(true);
 for(const route of ['receptors/PBP_BACTERIAL','molecule/CHEMBL403','molecule/CHEMBL4298137','molecule/CHEMBL4458276','textbook/antibiotici-beta-lattamici','news/fda-2026-11-24-bacfenssi-colorectal']){
  await q.goto(base+'#/'+route,{waitUntil:'domcontentloaded'});await q.reload({waitUntil:'domcontentloaded'});await q.waitForSelector('h1');
  if(route.startsWith('receptors')){await q.locator('[data-role-action="next"]').click();await q.locator('[data-role-action="next"]').click();assert.match(await q.locator('[data-role-result]').innerText(),/protetto/);}
  if(route.startsWith('molecule')){await q.locator('[data-ev="expand-all"]').click();assert.equal(await q.locator('[data-pk-metric]').count(),6);}
  if(route.startsWith('textbook')){await q.waitForSelector('[data-section]');assert.equal(await q.locator('[data-section]').count(),wallSectionCount);}
  if(route.startsWith('news')){await q.waitForSelector('.ev-news-card');assert.match(await q.locator('.ev-news-card').innerText(),/composito/);}
 }
 await off.close();assert.deepEqual(errors,[]);const report={passed:true,base,matrix,newSummaries:3,expandedSummaries:1,newPKContexts:3,explicitPKGaps:3,chapterSections:wallSectionCount,newNews:1,offline:true,playPause:true,autoStop:true,cleanup:true,slowCatalogPreservesInteraction:true,searches:3,errors};fs.writeFileSync(out+'/report.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});

