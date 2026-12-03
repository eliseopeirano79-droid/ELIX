const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{
 const browser=await chromium.launch(process.env.ELIX_BROWSER_CHANNEL?{channel:process.env.ELIX_BROWSER_CHANNEL}:{}),out=process.env.ELIX_NICOTINIC_OUTPUT||'/tmp/elix-audit/nicotinic-cinema';fs.mkdirSync(out,{recursive:true});
 const base=process.env.ELIX_BASE_URL||'http://127.0.0.1:8765/',errors=[],matrix=[];
 try{
 const context=await browser.newContext({reducedMotion:'reduce'}),p=await context.newPage();p.on('pageerror',e=>errors.push(e.message));
 for(const width of [1440,768,390,320])for(const theme of ['dark','light']){
  await p.setViewportSize({width,height:1000});await p.goto(base+'#/cinema/NACHR_MUSCLE');await p.waitForLoadState('networkidle');await p.waitForSelector('elix-nicotinic-cinema');if(await p.locator('body').getAttribute('data-theme')!==theme)await p.locator('[data-act="theme"]').click();
  assert.equal(await p.locator('#ex-cinema-target option').count(),10);
  for(const path of ['ach','block']){
   await p.locator('[data-nc-path="'+path+'"]').focus();await p.keyboard.press('Enter');
   for(let i=0;i<6;i++){
    assert.equal(await p.locator('elix-nicotinic-cinema').getAttribute('data-step'),String(i));
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    assert.equal(await p.locator('[data-nc-step][aria-current=step]').getAttribute('data-nc-step'),String(i));
    if(path==='block')assert.ok(!(await p.locator('elix-nicotinic-cinema').getAttribute('class')).includes('nc-flow'));
    if(i===3&&[1440,390].includes(width))await p.locator('.nc-main').screenshot({style:'.topbar,.elix-skip{visibility:hidden!important}',path:out+'/'+path+'-'+width+'-'+theme+'.png'});
    if(i<5)await p.locator('[data-nc-action=next]').click();
   }
   assert.ok(await p.locator('[data-nc-action=next]').isDisabled());
   if(path==='block')assert.match(await p.locator('[data-nc-text]').innerText(),/non è un substrato/);
  }
  await p.locator('[data-nc-answer=yes]').click();assert.match(await p.locator('[data-nc-feedback]').innerText(),/Rivedi/);await p.locator('[data-nc-answer=no]').focus();await p.keyboard.press('Enter');assert.match(await p.locator('[data-nc-feedback]').innerText(),/Esatto/);
  await p.locator('[data-nc-step="2"]').focus();await p.keyboard.press('Enter');assert.equal(await p.locator('elix-nicotinic-cinema').getAttribute('data-step'),'2');
  assert.equal(await p.locator('.nc-na-ion').evaluate(e=>getComputedStyle(e).animationName),'none');matrix.push({width,theme,states:12,keyboard:true,overflow:false,reducedMotion:true});
 }
 await context.close();
 const moving=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'no-preference'}),m=await moving.newPage();m.on('pageerror',e=>errors.push(e.message));await m.goto(base+'#/cinema/NACHR_MUSCLE');await m.waitForLoadState('networkidle');
 assert.equal(await m.evaluate(()=>document.querySelector('elix-nicotinic-cinema').timer),null);
 await m.evaluate(()=>window.frame=document.querySelector('.nc-frame svg'));await m.locator('[data-nc-speed]').selectOption('2');await m.locator('[data-nc-action=play]').click();await m.waitForFunction(()=>document.querySelector('elix-nicotinic-cinema').step===1);await m.locator('[data-nc-action=play]').click();assert.equal(await m.evaluate(()=>document.querySelector('elix-nicotinic-cinema').timer),null);assert.ok(await m.evaluate(()=>window.frame===document.querySelector('.nc-frame svg')));
 await m.locator('[data-nc-action=play]').click();await m.waitForFunction(()=>document.querySelector('elix-nicotinic-cinema').step===5);assert.equal(await m.evaluate(()=>document.querySelector('elix-nicotinic-cinema').timer),null);
 await m.locator('[data-nc-action=play]').click();await m.locator('[data-nc-path=block]').click();assert.equal(await m.evaluate(()=>document.querySelector('elix-nicotinic-cinema').timer),null);
 await m.locator('[data-nc-action=play]').click();await m.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'));});assert.equal(await m.evaluate(()=>document.querySelector('elix-nicotinic-cinema').timer),null);await m.evaluate(()=>delete document.hidden);
 await m.locator('[data-nc-action=play]').click();await m.evaluate(()=>window.oldCinema=document.querySelector('elix-nicotinic-cinema'));await m.locator('#ex-cinema-target').selectOption('ADRB2');await m.waitForSelector('.ex-cell-canvas');assert.equal(await m.evaluate(()=>window.oldCinema.timer),null);
 for(const target of ['ADRB2','ADRB1','AGTR1','ADRA2A','ADRA1A']){await m.locator('#ex-cinema-target').selectOption(target);await m.waitForSelector('.ex-cell-canvas');assert.equal(await m.locator('#ex-cinema-target').inputValue(),target);await m.locator('[data-elix=cinema-next]').click();await m.locator('[data-elix=cinema-reset]').click();}
 await m.locator('#ex-cinema-target').selectOption('NACHR_MUSCLE');await m.waitForSelector('elix-nicotinic-cinema');await moving.close();
 const nav=await browser.newContext({serviceWorkers:'block'}),n=await nav.newPage();n.setDefaultTimeout(45000);n.on('pageerror',e=>errors.push(e.message));
 await n.goto(base+'#/home');await n.waitForSelector('.eli-coverage dd');await n.locator('.bl-release-archive > summary').click();await n.locator('.bl-release-archive a[href="#/cinema/NACHR_MUSCLE"]').click();await n.waitForSelector('elix-nicotinic-cinema');
 for(const route of ['molecule/CHEMBL1201244','receptors/NACHR_MUSCLE','textbook/parasimpatico-e-colinergici']){await n.goto(base+'#/'+route);await n.waitForSelector('a[href="#/cinema/NACHR_MUSCLE"]');await n.locator('a[href="#/cinema/NACHR_MUSCLE"]').first().click();await n.waitForSelector('elix-nicotinic-cinema');}await nav.close();
 const slow=await browser.newContext({serviceWorkers:'block'}),sp=await slow.newPage();let release;const gate=new Promise(r=>release=r);await sp.route('**/data/catalog.json',async r=>{await gate;await r.continue();});await sp.goto(base+'#/cinema/NACHR_MUSCLE');await sp.locator('[data-nc-step="3"]').click();release();await sp.waitForLoadState('networkidle');assert.equal(await sp.locator('elix-nicotinic-cinema').getAttribute('data-step'),'3');await slow.close();
 const offline=await browser.newContext(),q=await offline.newPage();q.on('pageerror',e=>errors.push(e.message));await q.goto(base+'#/home');await q.waitForSelector('.eli-coverage dd');await q.evaluate(()=>navigator.serviceWorker.ready);await q.reload();await q.waitForSelector('.eli-coverage dd');await offline.setOffline(true);await q.goto(base+'#/cinema/NACHR_MUSCLE');await q.waitForSelector('elix-nicotinic-cinema');await q.reload();await q.waitForSelector('elix-nicotinic-cinema');await q.locator('[data-nc-path=block]').click();await q.locator('[data-nc-step="5"]').click();assert.match(await q.locator('[data-nc-title]').innerText(),/rocuronio/);await offline.close();
 assert.deepEqual(errors,[]);const report={passed:true,base,matrix,paths:2,states:12,noAutoplay:true,stableSceneDOM:true,playPause:true,autoStop:true,pathChangeStops:true,visibilityStops:true,routeChangeStops:true,previousGPCRs:5,navigation:true,slowCatalogPreservesState:true,offline:true,errors};fs.writeFileSync(out+'/report.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
