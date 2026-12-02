const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{
 const browser=await chromium.launch(process.env.ELIX_BROWSER_CHANNEL?{channel:process.env.ELIX_BROWSER_CHANNEL}:{}),out=process.env.ELIX_LIFECYCLE_OUTPUT||'/tmp/elix-audit/inhibitor-lifecycle';fs.mkdirSync(out,{recursive:true});
 const base=(process.env.ELIX_BASE_URL||'http://127.0.0.1:8765/'),errors=[],matrix=[];
 try{
  const context=await browser.newContext({reducedMotion:'reduce'}),p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));
  for(const width of [1440,768,390,320])for(const theme of ['dark','light']){
   await p.setViewportSize({width,height:1000});await p.goto(base+'#/lab/inhibitor-lifecycle');await p.waitForLoadState('networkidle');await p.waitForSelector('[data-lc-tab="reaction"]');await p.locator('[data-lc-tab="reaction"]').click();if(await p.locator('body').getAttribute('data-theme')!==theme)await p.locator('[data-act="theme"]').click();
   for(const pathway of ['avibactam','classical']){
    await p.locator('[data-lc-path="'+pathway+'"]').focus();await p.keyboard.press('Enter');
    for(let i=0;i<5;i++){
     assert.equal(await p.locator('[data-lc-number]').innerText(),`Passaggio ${i+1} di 5`);
     assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
     assert.equal(await p.locator('[data-lc-graphic] svg').count(),1);
     if(i<4)await p.locator('[data-lc-next]').click();
    }
    assert.ok(await p.locator('[data-lc-next]').isDisabled());
    if(pathway==='avibactam'){
     assert.deepEqual(await p.locator('.lc-enzyme text:last-child').allTextContents(),['Libero','Inibito']);
    }else{
     assert.deepEqual(await p.locator('.lc-enzyme text:last-child').allTextContents(),['Inibito','Libero']);
     assert.equal(await p.locator('.lc-fragments').count(),1);
    }
    if([1440,390].includes(width))await p.locator('.lc-lab').screenshot({style:'.topbar,.elix-skip{visibility:hidden!important}',path:out+'/'+pathway+'-'+width+'-'+theme+'.png'});
   }
   await p.locator('[data-lc-answer="yes"]').click();assert.match(await p.locator('[data-lc-feedback]').innerText(),/Rivedi/);
   await p.locator('[data-lc-answer="no"]').focus();await p.keyboard.press('Enter');assert.match(await p.locator('[data-lc-feedback]').innerText(),/Esatto/);
   await p.locator('[data-lc-tab="components"]').click();
   await p.locator('[data-lc-compare="equalAmoxicillin"]').click();
   assert.match(await p.locator('[data-lc-conclusion]').innerText(),/250 contro 125/);
   assert.deepEqual(await p.locator('.lc-amount strong').allTextContents(),['500 mg','250 mg','500 mg','125 mg']);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   if([1440,390].includes(width))await p.locator('.lc-lab').screenshot({style:'.topbar,.elix-skip{visibility:hidden!important}',path:out+'/components-'+width+'-'+theme+'.png'});
   matrix.push({width,theme,reactionStates:10,composition:true,keyboard:true,overflow:false});
  }
  await context.close();
  const moving=await browser.newContext({reducedMotion:'no-preference',viewport:{width:390,height:900}}),page=await moving.newPage();page.on('pageerror',e=>errors.push(e.message));await page.goto(base+'#/lab/inhibitor-lifecycle');await page.waitForLoadState('networkidle');
  await page.locator('[data-lc-play]').click();await page.waitForFunction(()=>document.querySelector('elix-inhibitor-lifecycle').step===1);
  await page.locator('[data-lc-play]').click();assert.equal(await page.evaluate(()=>document.querySelector('elix-inhibitor-lifecycle').timer),null);
  await page.locator('[data-lc-play]').click();await page.waitForFunction(()=>document.querySelector('elix-inhibitor-lifecycle').step===4);
  assert.equal(await page.evaluate(()=>document.querySelector('elix-inhibitor-lifecycle').timer),null);
  await page.locator('[data-lc-play]').click();await page.locator('[data-lc-tab="components"]').click();assert.equal(await page.evaluate(()=>document.querySelector('elix-inhibitor-lifecycle').timer),null);
  await page.locator('[data-lc-tab="reaction"]').click();await page.locator('[data-lc-play]').click();
  await page.evaluate(()=>{window.old=document.querySelector('elix-inhibitor-lifecycle');window.old.remove();});assert.equal(await page.evaluate(()=>window.old.timer),null);
  await moving.close();
  const app=await browser.newContext({serviceWorkers:'block'}),ap=await app.newPage();ap.on('pageerror',e=>errors.push(e.message));ap.setDefaultTimeout(45000);
  await ap.goto(base+'#/home');await ap.waitForSelector('.eli-coverage dd');await ap.locator('.bl-release-archive > summary').click();await ap.locator('.bl-release-archive a[href="#/lab/inhibitor-lifecycle"]').click();await ap.waitForSelector('elix-inhibitor-lifecycle');
  for(const [id,profile,prior] of [['CHEMBL1082','lifecycle-amoxicillina-amoxclav625-uk',true],['CHEMBL777','lifecycle-clavulanato-amoxclav625-uk',false]]){
    await ap.goto(base+'#/molecule/'+id);await ap.waitForSelector('[data-pk-context]');assert.equal(await ap.locator('a[href="#/lab/inhibitor-lifecycle"]').count(),1);await ap.locator('details[data-ev-section$=":adme"]>summary').click();await ap.waitForSelector('[data-reviewed-pk]');
    if(await ap.locator('#ev-pk-formulation').count())await ap.locator('#ev-pk-formulation').selectOption(profile);
    await ap.waitForSelector('[data-reviewed-pk="'+profile+'"]');assert.equal(await ap.locator('[data-pk-metric]').count(),6);
    if(prior){const options=await ap.locator('#ev-pk-formulation option').evaluateAll(os=>os.map(o=>o.value));assert.equal(options.length,2);await ap.locator('#ev-pk-formulation').selectOption(options.find(o=>o!==profile));await ap.waitForSelector('[data-reviewed-pk]:not([data-reviewed-pk="'+profile+'"])');}
  }
  for(const [id,sec,n,c]of [['antibiotici-beta-lattamici','inibitori-covalente-reversibile',47,50],['formulazioni-sali-bioequivalenza','associazione-due-quantita',25,11]]){
    await ap.goto(base+'#/textbook/'+id);await ap.waitForSelector('[data-section="'+sec+'"]');assert.equal(await ap.locator('.ex-reading > section[data-section]').count(),n);assert.equal(await ap.locator('.ex-selfcheck details').count(),c);await ap.locator('[data-section="'+sec+'"] a[href="#/lab/inhibitor-lifecycle"]').click();await ap.waitForSelector('elix-inhibitor-lifecycle');
  }
  await ap.goto(base+'#/home');await ap.locator('.bl-release-archive > summary').click();await ap.locator('.bl-previous a[href="#/lab/joint-exposure"]').click();await ap.waitForSelector('elix-joint-exposure');await app.close();
  const slow=await browser.newContext({serviceWorkers:'block'}),sp=await slow.newPage();let release;const gate=new Promise(r=>release=r);await sp.route('**/data/catalog.json',async r=>{await gate;await r.continue();});await sp.goto(base+'#/lab/inhibitor-lifecycle');await sp.locator('[data-lc-next]').click();await sp.locator('[data-lc-next]').click();release();await sp.waitForLoadState('networkidle');assert.equal(await sp.locator('[data-lc-number]').innerText(),'Passaggio 3 di 5');await slow.close();
  const offline=await browser.newContext(),q=await offline.newPage();q.on('pageerror',e=>errors.push(e.message));await q.goto(base+'#/home');await q.waitForSelector('.eli-coverage dd');await q.evaluate(()=>navigator.serviceWorker.ready);await q.reload();await q.waitForSelector('.eli-coverage dd');await offline.setOffline(true);await q.goto(base+'#/lab/inhibitor-lifecycle');await q.waitForSelector('[data-lc-next]');await q.reload();await q.waitForSelector('[data-lc-next]');await q.locator('[data-lc-tab="components"]').click();await q.locator('[data-lc-compare="equalAmoxicillin"]').click();assert.match(await q.locator('[data-lc-conclusion]').innerText(),/250 contro 125/);await offline.close();
  assert.deepEqual(errors,[]);
  const report={passed:true,base,scope:'integrated app browser verification',navigation:true,productProfiles:2,priorAmoxicillinContext:true,chapters:2,slowCatalogPreservesInteraction:true,offline:true,matrix,playPause:true,autoStop:true,tabStopsAnimation:true,detachStopsAnimation:true,errors};fs.writeFileSync(out+'/report.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exit(1);});
