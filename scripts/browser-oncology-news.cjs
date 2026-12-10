const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const base=process.env.ELIX_BASE_URL||'http://127.0.0.1:8765/',out=process.env.ELIX_SCREENSHOT_DIR||'/tmp/elix-oncology-news';fs.mkdirSync(out,{recursive:true});
const review=require('../data/oncology-news-review.json');
const currentNewsIds=require('../data/news.json').currentReview.itemIds;
(async()=>{const b=await chromium.launch(),errors=[],matrix=[];try{
 const ctx=await b.newContext({reducedMotion:'reduce'}),p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));
 for(const width of [1440,768,390,320])for(const theme of ['dark','light']){
  await p.setViewportSize({width,height:950});await p.goto(base+'#/home');await p.waitForSelector('.eli-coverage dd');if(await p.locator('body').getAttribute('data-theme')!==theme)await p.locator('[data-act=theme]').click();
  assert.deepEqual((await p.locator('.eli-coverage dd').allTextContents()).map(s=>Number(s.replace(/[^0-9]/g,''))),[4232,178,106,79]);
  if([1440,390].includes(width))await p.locator('.bl-release').screenshot({path:out+`/home-${width}-${theme}.png`,style:'.topbar,.elix-skip{visibility:hidden!important}'});
  await p.locator('.bl-release-archive').evaluate(e=>e.open=true);assert.match(await p.locator('[aria-label="Novità: farmaci e notizie oncologiche"] h2').innerText(),/Nuovi farmaci nel catalogo/);await p.locator('.bl-previous > .bl-release-links a[href="#/molecule/CHEMBL4650316"]').click();await p.waitForSelector('[data-curated-context]');assert.equal(await p.locator('[data-curated-context] a[href^="#/news/"]').count(),2);
  await p.locator('[data-curated-context] a[href$="adjuvant"]').focus();await p.keyboard.press('Enter');await p.waitForSelector('[data-news-id="fda-2026-11-23-giredestrant-adjuvant"]');
  await p.locator('.ev-news-path a[href$="everolimus"]').click();await p.waitForSelector('[data-news-id="fda-2026-11-16-giredestrant-everolimus"]');assert.match(await p.locator('.ev-news-card').innerText(),/ESR1/);
  await p.goto(base+'#/news');await p.waitForSelector('#ev-news-scope');await p.locator('#ev-news-kind').selectOption('');await p.locator('#ev-news-query').fill('');await p.locator('#ev-news-scope').selectOption('current');assert.deepEqual((await p.locator('.ev-news-card').evaluateAll(cards=>cards.map(c=>c.dataset.newsId))).sort(),[...currentNewsIds].sort());await p.locator('#ev-news-scope').selectOption('all');await p.locator('#ev-news-kind').selectOption('Autorizzazione accelerata USA');assert.equal(await p.locator('.ev-news-card').count(),3);
  await p.goto(base+'#/news/jamaoncol-2026-4258');await p.waitForSelector('[data-news-id="jamaoncol-2026-4258"]');assert.equal(await p.locator('.ev-news-card').count(),1);await p.locator('.ev-news-card details summary').click();assert.match(await p.locator('.ev-news-card').innerText(),/21 di questi 34/);assert.match(await p.locator('.ev-news-card').innerText(),/né equivalenza/);assert.equal(await p.locator('a[href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13691915/"]').count(),1);
  if([1440,390].includes(width))await p.locator('.ev-news-card').screenshot({path:out+`/ispy-${width}-${theme}.png`,style:'.topbar,.elix-skip{visibility:hidden!important}'});
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));matrix.push({width,theme,home:true,identityNewsLinks:true,indicationLinks:true,filters:true,keyboard:true,trialDenominators:true,noOverflow:true});
 }
 for(const [query,id] of [['giredestrant','CHEMBL4650316'],['neladalkib','CHEMBL6068023'],['pimicotinib','CHEMBL5314535'],['AZD2936','CHEMBL5314706']]){
  await p.goto(base+'#/home');await p.locator('[data-act=search-open]').click();await p.locator('#global-search').fill(query);await p.locator(`#search-overlay a[href="#/molecule/${id}"]`).first().click();await p.waitForSelector('[data-curated-context="'+id+'"]');assert.match(await p.locator('.ev-intro-state').first().innerText(),/non ancora sintetizzati/);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 }
 await p.waitForFunction(()=>!!navigator.serviceWorker.controller);await ctx.setOffline(true);
 for(const id of review.newNews){await p.goto(base+'#/news/'+id);await p.reload();await p.waitForSelector('[data-news-id="'+id+'"]');}
 for(const id of review.newIdentities){await p.goto(base+'#/molecule/'+id);await p.reload();await p.waitForSelector('[data-curated-context="'+id+'"]');}
 await p.goto(base+'#/textbook/fonti-regolazione-evidenza');await p.waitForSelector('elix-evidence-explorer');await ctx.close();assert.deepEqual(errors,[]);
 fs.writeFileSync(out+'/report.json',JSON.stringify({passed:true,base,matrix,globalSearch:true,offlineNews:8,offlineNewIdentities:4,offlineTheory:true,errors},null,2));console.log('ONCOLOGY_NEWS_BROWSER_PASS');
}finally{await b.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
