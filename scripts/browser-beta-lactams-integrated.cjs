const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{
 const base=process.env.ELIX_BASE_URL||'http://127.0.0.1:8765/',out=process.env.ELIX_BETA_OUTPUT||'/tmp/elix-audit/beta-lactams';fs.mkdirSync(out,{recursive:true});
 const browser=await chromium.launch(process.env.ELIX_BROWSER_CHANNEL?{channel:process.env.ELIX_BROWSER_CHANNEL}:{}),errors=[],matrix=[];
 try{
 const ctx=await browser.newContext({serviceWorkers:'block',reducedMotion:'reduce'}),p=await ctx.newPage();p.setDefaultTimeout(30000);p.on('pageerror',e=>errors.push(e.message));await ctx.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
 const {BETA_LACTAM_BATCH:batch}=await import('../elix-beta-lactam-batch.js');
 const modes=['synthesis','blockade','enzyme','altered'];
 for(const width of [1440,768,390,320])for(const theme of ['dark','light']){
  await p.setViewportSize({width,height:1000});await p.goto(base+'#/receptors/PBP_BACTERIAL');await p.waitForSelector('elix-beta-lactam-lab');
  if(await p.locator('body').getAttribute('data-theme')!==theme)await p.locator('[data-act="theme"]').click();
  const lab=p.locator('elix-beta-lactam-lab');assert.equal(await lab.evaluate(e=>e.timer),null);assert.equal(await lab.locator('.bl-stage').getAttribute('data-step'),'0');
  for(const mode of modes){
   await lab.locator(`[data-bl-mode="${mode}"]`).focus();await p.keyboard.press('Enter');assert.equal(await lab.locator('.bl-stage').getAttribute('data-mode'),mode);
   for(let i=0;i<3;i++)await lab.locator('[data-bl="next"]').click();
   assert.equal(await lab.locator('.is-crosslink').count(),mode==='blockade'?0:1);assert.equal(await lab.locator('.is-bound').count(),mode==='blockade'?1:0);assert.equal(await lab.locator('.is-hydrolyzed').count(),mode==='enzyme'?1:0);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),mode+' overflow '+width);
   if((width===1440&&theme==='dark')||(width===390&&theme==='light'))await lab.screenshot({path:out+`/lab-${mode}-${width}-${theme}.png`,style:'.topbar,.elix-skip{visibility:hidden!important}'});
  }
  await lab.locator('[data-bl-answer="target"]').click();assert.match(await lab.locator('[data-bl-feedback]').innerText(),/diversi/);await lab.locator('[data-bl-answer="drug"]').click();assert.match(await lab.locator('[data-bl-feedback]').innerText(),/Esatto/);
  await lab.locator('[data-bl="reset"]').click();assert.equal(await lab.locator('.bl-stage').getAttribute('data-step'),'0');matrix.push({width,theme,scenarios:4,keyboard:true,noOverflow:true});
 }
 // Real timer, pause and cleanup: playback only starts after an explicit action.
 await p.emulateMedia({reducedMotion:'no-preference'});await p.locator('[data-bl-mode="blockade"]').click();await p.locator('[data-bl="play"]').click();await p.waitForFunction(()=>document.querySelector('elix-beta-lactam-lab').step===1);await p.locator('[data-bl="play"]').click();await p.waitForTimeout(2000);assert.equal(await p.locator('.bl-stage').getAttribute('data-step'),'1');
 await p.locator('[data-bl="play"]').click();await p.waitForFunction(()=>document.querySelector('elix-beta-lactam-lab').step===3);assert.equal(await p.locator('elix-beta-lactam-lab').evaluate(e=>e.timer),null);
 await p.locator('[data-bl="play"]').click();await p.evaluate(()=>{window.detachedLab=document.querySelector('elix-beta-lactam-lab');location.hash='#/home';});await p.waitForSelector('.bl-release');assert.equal(await p.evaluate(()=>window.detachedLab.timer),null);
 for(const width of [1440,390]){
  await p.setViewportSize({width,height:1000});await p.goto(base+'#/home');await p.waitForSelector('.eli-coverage dd');await p.screenshot({path:out+`/home-${width}.png`});
  if(!await p.locator('.bl-release a[href="#/receptors/PBP_BACTERIAL"]').isVisible())await p.locator('.bl-release-archive > summary').click();await p.locator('.bl-release a[href="#/receptors/PBP_BACTERIAL"]').click();await p.waitForSelector('elix-beta-lactam-lab');await p.waitForSelector('elix-inhibitor-lab');
  for(const [id,drug] of [['CHEMBL174','ampicillina'],['CHEMBL1435','cefazolina'],['CHEMBL127','meropenem']]){
   await p.goto(base+'#/molecule/'+id);await p.waitForSelector('[data-ev="expand-all"]');await p.locator('[data-ev="expand-all"]').click();await p.waitForSelector(`[data-batch-pharmacology="${drug}"]`);
   const d=batch.drugs.find(x=>x.id===drug);for(const text of [d.mechanism,d.clinical,d.critical,d.interactions])assert.ok((await p.locator('#elix-main').innerText()).includes(text));for(const ref of d.references)assert.ok(await p.locator(`[data-batch-pharmacology="${drug}"] a[href="${batch.sources.find(x=>x.id===ref.id).url}"]`).count()>=1);await p.waitForFunction(()=>document.querySelectorAll('.vd-loading').length===0);await p.waitForLoadState('networkidle');await p.waitForTimeout(300);assert.equal(await p.locator(`a[href="#/receptors/PBP_BACTERIAL"]`).count()>0,true);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   await p.locator(`[data-batch-pharmacology="${drug}"]`).evaluate(e=>e.scrollIntoView({block:"start",behavior:"instant"}));await p.screenshot({path:out+`/${drug}-${width}.png`,style:'.topbar,.elix-skip{visibility:hidden!important}'});
  }
  await p.goto(base+'#/news');await p.waitForSelector('#ev-news-kind');assert.equal(await p.locator('.ev-news-card').count(),33);assert.match(await p.locator('.ev-news-status').innerText(),/1 nuova notizia · 32 in archivio/);await p.screenshot({path:out+`/news-${width}.png`});
  await p.locator('#ev-news-kind').selectOption({label:'Sicurezza'});assert.equal(await p.locator('.ev-news-card').count(),1);
  await p.goto(base+'#/news/ema-2026-11-baxdrostat');await p.waitForSelector('.ev-news-card');assert.match(await p.locator('.ev-news-card').innerText(),/Baxdrostat/);assert.equal(await p.locator('.ev-news-card').count(),1);
  await p.goto(base+'#/news');await p.locator('#ev-news-kind').selectOption('');
 }
 await p.goto(base+'#/textbook/antibiotici-beta-lattamici');await p.locator('.bl-gallery a').click();await p.waitForSelector('elix-beta-lactam-lab');await p.locator('.bl-links a[href="#/molecule/CHEMBL127"]').click();await p.waitForSelector('[data-ev="expand-all"]');await p.locator('[data-ev="expand-all"]').click();await p.waitForSelector('[data-batch-pharmacology="meropenem"]');
 for(const [query,id] of [['Ampicillina','CHEMBL174'],['Cefazolina','CHEMBL1435'],['Meropenem','CHEMBL127']]){await p.locator('[data-act="search-open"]').click();await p.locator('#global-search').fill(query);await p.locator(`#global-results a[href="#/molecule/${id}"]`).click();await p.waitForSelector('#search-overlay',{state:'hidden'});await p.waitForSelector('[data-batch-pharmacology]');}
 await ctx.close();
 const offline=await browser.newContext(),page=await offline.newPage();page.setDefaultTimeout(90000);page.on('pageerror',e=>errors.push(e.message));await page.goto(base+'#/home');await page.waitForFunction(()=>!!navigator.serviceWorker.controller);await offline.setOffline(true);await page.reload();await page.waitForSelector('.bl-release');
 if(!await page.locator('.bl-release a[href="#/receptors/PBP_BACTERIAL"]').isVisible())await page.locator('.bl-release-archive > summary').click();await page.locator('.bl-release a[href="#/receptors/PBP_BACTERIAL"]').click();await page.waitForSelector('elix-beta-lactam-lab');await page.locator('[data-bl-mode="enzyme"]').click();for(let i=0;i<3;i++)await page.locator('[data-bl="next"]').click();assert.equal(await page.locator('.is-hydrolyzed').count(),1);
 await page.locator('.bl-links a[href="#/molecule/CHEMBL127"]').click();await page.waitForSelector('[data-ev="expand-all"]');await page.locator('[data-ev="expand-all"]').click();await page.waitForSelector('[data-batch-pharmacology="meropenem"]');await page.evaluate(()=>location.hash='#/news');await page.waitForSelector('.ev-news-card');assert.equal(await page.locator('.ev-news-card').count(),33);
 assert.equal(await page.evaluate(async()=> (await fetch('./data/beta-lactams-integrated-reading.json').then(r=>r.json())).newBookPagesRead),0);await offline.close();assert.deepEqual(errors,[]);
 const report={passed:true,base,matrix,scenarios:4,originalBatchSummaries:3,originalBatchNews:3,totalNews:31,currentReviewNews:1,archive:30,playPauseAndCleanup:true,search:true,bidirectionalLinks:true,newsFilterAndDeepLink:true,offline:true,errors};fs.writeFileSync(out+'/report.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
