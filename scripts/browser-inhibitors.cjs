const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{
 const wallSectionCount=(await import('../elix-theory-cell-wall.js')).THEORY_CELL_WALL.sections.length;
 const base=process.env.ELIX_BASE_URL||'http://127.0.0.1:8765/',out=process.env.ELIX_INHIB_OUTPUT||'/tmp/elix-audit/inhibitors';fs.mkdirSync(out,{recursive:true});
 const browser=await chromium.launch(process.env.ELIX_BROWSER_CHANNEL?{channel:process.env.ELIX_BROWSER_CHANNEL}:{}),errors=[],matrix=[];
 try{
  const {INHIBITORS_BATCH:batch}=await import('../elix-inhibitors-batch.js');
  const ctx=await browser.newContext({serviceWorkers:'block',reducedMotion:'reduce'}),p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));await ctx.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
  // Reproduce a slow first catalog load while the learner is already using the lab.
  let releaseCatalog;const catalogGate=new Promise(resolve=>releaseCatalog=resolve);
  await p.route('**/data/catalog.json',async route=>{await catalogGate;await route.continue();});
  await p.goto(base+'#/receptors/PBP_BACTERIAL');await p.waitForSelector('elix-inhibitor-lab');
  await p.locator('[data-bi="inhibitor"]').click();await p.locator('[data-bi="next"]').click();
  await p.evaluate(()=>window.labDuringCatalogLoad=document.querySelector('elix-inhibitor-lab'));
  const indexResponse=p.waitForResponse(r=>r.url().endsWith('/data/verified/index.json'));releaseCatalog();await(await indexResponse).finished();
  await p.waitForTimeout(500); // Let the catalog parsing and its completion callback run.
  assert.deepEqual(await p.evaluate(()=>({sameNode:window.labDuringCatalogLoad===document.querySelector('elix-inhibitor-lab'),step:window.labDuringCatalogLoad.step,enabled:window.labDuringCatalogLoad.enabled})),{sameNode:true,step:1,enabled:true});
  await p.unroute('**/data/catalog.json');await p.goto(base+'#/home');await p.waitForSelector('.eli-coverage dd');assert.deepEqual((await p.locator('.eli-coverage dd').allTextContents()).map(x=>Number(x.replace(/[^0-9]/g,''))),[4230,174,103,79]);
  const searchPage=await ctx.newPage();let releaseSearchCatalog;const searchGate=new Promise(resolve=>releaseSearchCatalog=resolve);
  await searchPage.route('**/data/catalog.json',async route=>{await searchGate;await route.continue();});
  await searchPage.goto(base+'#/receptors/PBP_BACTERIAL');await searchPage.waitForSelector('elix-inhibitor-lab');await searchPage.locator('[data-act="search-open"]').click();await searchPage.locator('#global-search').fill('Piperacillin');releaseSearchCatalog();
  await searchPage.locator('#global-results a[href="#/molecule/CHEMBL702"]').first().waitFor();await searchPage.close();
  for(const width of [1440,768,390,320])for(const theme of ['dark','light']){
   await p.setViewportSize({width,height:1000});await p.goto(base+'#/receptors/PBP_BACTERIAL');await p.waitForSelector('elix-inhibitor-lab');if(await p.locator('body').getAttribute('data-theme')!==theme)await p.locator('[data-act="theme"]').click();
   for(const obstacle of ['susceptible','insensitive','target','access'])for(const enabled of [false,true]){
    await p.locator('[data-bi-obstacle="'+obstacle+'"]').click();const toggle=p.locator('[data-bi="inhibitor"]');if(await toggle.getAttribute('aria-pressed')!==String(enabled)){await toggle.focus();await p.keyboard.press('Enter');}
    for(let n=0;n<3;n++)await p.locator('[data-bi="next"]').click();assert.equal(await p.locator('[data-bi="next"]').isDisabled(),true);
    const classes=await p.locator('.bi-stage').getAttribute('class');assert.equal(classes.includes('is-bound'),obstacle==='susceptible'&&enabled);assert.equal(classes.includes('is-hydrolyzed'),obstacle==='insensitive'||(obstacle==='susceptible'&&!enabled));
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   }
   await p.locator('[data-bi-answer="yes"]').click();assert.match(await p.locator('[data-bi-feedback]').innerText(),/Prova lo scenario/);await p.locator('[data-bi-answer="no"]').click();assert.match(await p.locator('[data-bi-feedback]').innerText(),/Esatto/);
   await p.locator('[data-bi-obstacle="susceptible"]').click();for(let n=0;n<3;n++)await p.locator('[data-bi="next"]').click();
   if((width===1440&&theme==='dark')||(width===390&&theme==='light')||width===320)await p.locator('elix-inhibitor-lab').screenshot({path:out+'/lab-'+width+'-'+theme+'.png',style:'.topbar,.elix-skip{visibility:hidden!important}'});
   matrix.push({width,theme,comparisons:8,quiz:true,keyboard:true,noOverflow:true});
  }
  await p.locator('[data-bi="play"]').click();assert.equal(await p.locator('[data-bi="play"]').innerText(),'Pausa');await p.waitForFunction(()=>document.querySelector('elix-inhibitor-lab').step>0);await p.locator('[data-bi="play"]').click();assert.equal(await p.locator('elix-inhibitor-lab').evaluate(el=>el.timer),null);
  await p.locator('[data-bi="play"]').click();await p.evaluate(()=>window.detachedLab=document.querySelector('elix-inhibitor-lab'));await p.goto(base+'#/home');await p.waitForSelector('.bl-release');assert.equal(await p.evaluate(()=>window.detachedLab.timer),null);assert.ok(await p.locator('.bl-release a[href="#/receptors/PBP_BACTERIAL"]').count());
  for(const width of [1440,390]){
   await p.setViewportSize({width,height:1000});await p.goto(base+'#/home');await p.waitForSelector('.eli-coverage dd');await p.screenshot({path:out+'/home-'+width+'.png'});
   for(const d of batch.drugs){await p.goto(base+'#/molecule/'+d.chembl);await p.waitForSelector('[data-ev="expand-all"]');await p.locator('[data-ev="expand-all"]').click();const card=p.locator('[data-batch-pharmacology="'+d.id+'"]');await card.waitFor();for(const field of ['mechanism','clinical','critical'])assert.ok((await p.locator('#elix-main').innerText()).includes(d[field]));assert.ok(await p.locator('a[href="#/receptors/PBP_BACTERIAL"]').count()>0);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));await card.locator('xpath=ancestor::details[1]').screenshot({path:out+'/summary-'+d.id+'-'+width+'.png',style:'.topbar,.elix-skip{visibility:hidden!important}'});}
  }
  for(const [query,id] of [['Piperacillin','CHEMBL702'],['Tazobactam','CHEMBL404'],['Clavulanato','CHEMBL777']]){await p.locator('[data-act="search-open"]').click();await p.locator('#global-search').fill(query);await p.locator('#global-results a[href="#/molecule/'+id+'"]').first().click();await p.waitForSelector('#search-overlay',{state:'hidden'});await p.waitForSelector('[data-ev="expand-all"]');}
  await p.goto(base+'#/textbook/antibiotici-beta-lattamici');await p.waitForSelector('[data-section]');assert.equal(await p.locator('[data-section]').count(),wallSectionCount);assert.match(await p.locator('body').innerText(),/Antibiotico e inibitore: riconoscere due ruoli/);await ctx.close();
  const offline=await browser.newContext(),q=await offline.newPage();q.on('pageerror',e=>errors.push(e.message));await q.goto(base+'#/home');await q.waitForFunction(()=>!!navigator.serviceWorker.controller);await offline.setOffline(true);
  for(const route of ['receptors/PBP_BACTERIAL',...batch.drugs.map(d=>'molecule/'+d.chembl),'textbook/antibiotici-beta-lattamici']){await q.goto(base+'#/'+route,{waitUntil:'domcontentloaded'});await q.reload({waitUntil:'domcontentloaded'});await q.waitForSelector('h1');if(route.startsWith('receptors')){await q.locator('[data-bi="inhibitor"]').click();for(let n=0;n<3;n++)await q.locator('[data-bi="next"]').click();assert.ok((await q.locator('.bi-stage').getAttribute('class')).includes('is-bound'));}if(route.startsWith('molecule')){await q.locator('[data-ev="expand-all"]').click();await q.waitForSelector('[data-batch-pharmacology]');}if(route.startsWith('textbook')){await q.waitForSelector('[data-section]');assert.equal(await q.locator('[data-section]').count(),wallSectionCount);}}
  assert.equal(await q.evaluate(async()=> (await fetch('./data/inhibitors-reading.json').then(r=>r.json())).newReadPdfPages),6);await offline.close();assert.deepEqual(errors,[]);
  fs.writeFileSync(out+'/report.json',JSON.stringify({passed:true,base,matrix,summaries:3,chapterSections:wallSectionCount,offline:true,playPause:true,cleanup:true,slowCatalogPreservesInteraction:true,openSearchUpdatesAfterCatalog:true,errors},null,2));console.log('INHIBITORS_BROWSER_PASS');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
