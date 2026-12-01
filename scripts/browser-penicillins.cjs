const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{
 const base=process.env.ELIX_BASE_URL||'http://127.0.0.1:8765/',out=process.env.ELIX_PEN_OUTPUT||'/tmp/elix-audit/penicillins';fs.mkdirSync(out,{recursive:true});
 const b=await chromium.launch(process.env.ELIX_BROWSER_CHANNEL?{channel:process.env.ELIX_BROWSER_CHANNEL}:{}),errors=[],matrix=[];
 try{
 const {PENICILLINS_BATCH:batch}=await import('../elix-penicillins-batch.js');
 const ctx=await b.newContext({serviceWorkers:'block',reducedMotion:'reduce'}),p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));await ctx.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
 for(const width of [1440,768,390,320])for(const theme of ['dark','light']){
  await p.setViewportSize({width,height:1000});await p.goto(base+'#/receptors/PBP_BACTERIAL');await p.waitForSelector('elix-penicillin-comparison');
  if(await p.locator('body').getAttribute('data-theme')!==theme)await p.locator('[data-act="theme"]').click();
  for(const lens of ['food','resistance']){
   const control=p.locator('[data-pen-lens="'+lens+'"]');await control.focus();await p.keyboard.press('Enter');assert.equal(await control.getAttribute('aria-pressed'),'true');assert.equal(await p.locator('[data-pen-card]').count(),4);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   if((width===1440&&theme==='dark')||(width===390&&theme==='light'))await p.locator('elix-penicillin-comparison').screenshot({path:out+'/compare-'+lens+'-'+width+'-'+theme+'.png',style:'.topbar,.elix-skip{visibility:hidden!important}'});
  }
  await p.locator('[data-pen-answer="yes"]').click();assert.match(await p.locator('[data-pen-feedback]').innerText(),/penicillina V/);await p.locator('[data-pen-answer="no"]').click();assert.match(await p.locator('[data-pen-feedback]').innerText(),/Esatto/);
  assert.equal(await p.locator('elix-beta-lactam-lab').count(),1);matrix.push({width,theme,lenses:2,cards:4,keyboard:true,noOverflow:true});
 }
 for(const width of [1440,390]){
  await p.setViewportSize({width,height:1000});await p.goto(base+'#/home');await p.waitForSelector('.eli-coverage dd');if(!await p.locator('.bl-release a[href="#/receptors/PBP_BACTERIAL"]').isVisible())await p.locator('.bl-release-archive > summary').click();await p.locator('.bl-release a[href="#/receptors/PBP_BACTERIAL"]').click();await p.waitForSelector('elix-penicillin-comparison');assert.equal(await p.locator('[data-pen-card]').count(),4);await p.goto(base+'#/home');await p.waitForSelector('.eli-coverage dd');await p.screenshot({path:out+'/home-'+width+'.png'});
  for(const [id,slug,profile] of [['CHEMBL29','benzilpenicillina',null],['CHEMBL615','fenossimetilpenicillina','pen-v-tablets-uk'],['CHEMBL222645','flucloxacillina','pen-fluclox-capsules-uk']]){
   await p.goto(base+'#/molecule/'+id);await p.waitForSelector('[data-ev="expand-all"]');await p.locator('[data-ev="expand-all"]').click();await p.waitForSelector('[data-batch-pharmacology="'+slug+'"]');await p.waitForFunction(()=>document.querySelectorAll('.vd-loading').length===0);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   assert.ok(await p.locator('a[href="#/receptors/PBP_BACTERIAL"]').count()>0);const drug=batch.drugs.find(d=>d.chembl===id);for(const field of ['mechanism','clinical','critical','interactions'])assert.ok((await p.locator('#elix-main').innerText()).includes(drug[field]),slug+'/'+field);
   if(profile){assert.equal(await p.locator('[data-reviewed-pk="'+profile+'"] [data-pk-metric]').count(),6);assert.match(await p.locator('[data-reviewed-pk="'+profile+'"] [data-pk-metric="bioavailability"]').innerText(),/Assoluta/);await p.locator('[data-reviewed-pk="'+profile+'"]').screenshot({path:out+'/pk-'+slug+'-'+width+'.png',style:'.topbar,.elix-skip{visibility:hidden!important}'});}
   await p.locator('[data-batch-pharmacology="'+slug+'"]').screenshot({path:out+'/summary-'+slug+'-'+width+'.png',style:'.topbar,.elix-skip{visibility:hidden!important}'});
  }
 }
 await p.goto(base+'#/textbook/antibiotici-beta-lattamici');await p.waitForSelector('h1');assert.ok((await p.locator('body').innerText()).includes('Cibo e assorbimento'));assert.ok((await p.locator('body').innerText()).includes('Tre proprietà'));
 for(const [query,id] of [['Penicillina G','CHEMBL29'],['Phenoxymethylpenicillin','CHEMBL615'],['Flucloxacillina','CHEMBL222645'],['Floxacillin','CHEMBL222645']]){await p.locator('[data-act="search-open"]').click();await p.locator('#global-search').fill(query);await p.locator('#global-results a[href="#/molecule/'+id+'"]').first().click();await p.waitForSelector('#search-overlay',{state:'hidden'});await p.waitForSelector('[data-ev="expand-all"]');}
 await ctx.close();
 const offline=await b.newContext(),q=await offline.newPage();q.on('pageerror',e=>errors.push(e.message));await q.goto(base+'#/home');await q.waitForFunction(()=>!!navigator.serviceWorker.controller);await offline.setOffline(true);
 for(const route of ['receptors/PBP_BACTERIAL','molecule/CHEMBL222645','molecule/CHEMBL615','textbook/antibiotici-beta-lattamici']){
  await q.goto(base+'#/'+route);await q.reload();await q.waitForSelector('h1');assert.ok(await q.locator('body').innerText());if(route.startsWith('receptors')){await q.locator('[data-pen-lens="resistance"]').click();assert.equal(await q.locator('[data-pen-card]').count(),4);}
 }
 assert.equal(await q.evaluate(async()=> (await fetch('./data/penicillins-reading.json').then(r=>r.json())).newReadPdfPages),7);await offline.close();assert.deepEqual(errors,[]);
 const report={passed:true,base,matrix,summaries:3,profiles:2,expandedChapter:true,offline:true,errors};fs.writeFileSync(out+'/report.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1});

