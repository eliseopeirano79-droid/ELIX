/* ELIX • servizio offline e aggiornamenti delle versioni pubblicate */
// Scoped caches let old links coexist without deleting another app or path.
const CACHE_PREFIX = 'elix@'+new URL(self.registration.scope).pathname+'::';
const CACHE = CACHE_PREFIX+'0.187.1';
const RUNTIME=CACHE+'-runtime';
const MAX_RUNTIME=120;
const FILES = ["./elix-apoc3.js","./elix-t1d.js","./elix-t1d.css","./elix-t1d-batch.js","./elix-theory-t1d.js","./data/t1d-stages-reading.json","./data/t1d-stages-review.json","./elix-apoc3.css","./elix-apoc3-batch.js","./elix-theory-apoc3.js","./data/apoc3-clearance-reading.json","./data/apoc3-clearance-review.json","./elix-omega3.js","./elix-omega3.css","./elix-omega3-batch.js","./elix-theory-omega3.js","./data/omega3-evidence-reading.json","./data/omega3-evidence-review.json","./elix-oxybate.js","./elix-oxybate.css","./elix-oxybate-batch.js","./elix-theory-oxybate.js","./data/oxybate-context-reading.json","./data/oxybate-context-review.json","./elix-cholinergic.js","./elix-cholinergic.css","./elix-ipidacrine-batch.js","./elix-theory-ipidacrine.js","./data/cholinergic-evidence-reading.json","./data/cholinergic-evidence-review.json","./elix-atomoxetine.js","./elix-atomoxetine.css","./elix-atomoxetine-batch.js","./elix-theory-atomoxetine.js","./data/atomoxetine-net-reading.json","./data/atomoxetine-net-review.json","./elix-ras.js","./elix-ras.css","./elix-ras-batch.js","./elix-theory-ras.js","./data/ras-access-reading.json","./data/ras-access-review.json","./data/oncology-news-review.json","./elix-sglt2-batch.js","./elix-theory-sglt2.js","./elix-sglt2.js","./elix-sglt2.css","./data/sglt2-reading.json","./data/sglt2-review.json","./elix-pcsk9.js","./elix-pcsk9.css","./elix-pcsk9-batch.js","./elix-theory-pcsk9.js","./data/pcsk9-reading.json","./data/pcsk9-review.json","./elix-cholesterol.js","./elix-cholesterol.css","./elix-cholesterol-batch.js","./elix-theory-cholesterol.js","./data/cholesterol-reading.json","./data/cholesterol-review.json","./elix-factor-xa.js","./elix-factor-xa.css","./elix-factor-xa-batch.js","./elix-theory-factor-xa.js","./data/factor-xa-reading.json","./data/factor-xa-review.json","./elix-absorption-batch.js","./elix-theory-absorption.js","./elix-absorption.js","./elix-absorption.css","./data/absorption-bioavailability-reading.json","./data/absorption-bioavailability-review.json","./elix-renal-excretion-batch.js","./elix-theory-renal-excretion.js","./elix-renal-excretion.js","./elix-renal-excretion.css","./data/renal-excretion-reading.json","./data/renal-excretion-review.json","./elix-prodrug-batch.js","./elix-theory-prodrugs.js","./elix-prodrug-explorer.js","./elix-prodrug-explorer.css","./data/prodrug-pathways-reading.json","./data/prodrug-pathways-review.json","./elix-gaba-batch.js","./elix-theory-gaba.js","./data/gaba-hypnotics-reading.json","./data/gaba-hypnotics-review.json","./elix-immune-batch.js","./elix-theory-immune.js","./elix-immune-checkpoints.js","./elix-immune-checkpoints.css","./data/immune-checkpoints-reading.json","./data/immune-checkpoints-review.json","./elix-microtubule-batch.js","./elix-theory-microtubules.js","./elix-microtubules.js","./elix-microtubules.css","./data/microtubule-dynamics-reading.json","./data/microtubule-dynamics-review.json","./elix-beta-selectivity.js","./elix-beta-selectivity.css","./elix-beta-selectivity-batch.js","./elix-theory-beta-selectivity.js","./data/beta-selectivity-reading.json","./data/beta-selectivity-review.json","./elix-cardiac-batch.js","./elix-theory-cardiac.js","./elix-cardiac-explorer.js","./elix-cardiac.css","./data/cardiac-excitability-reading.json","./data/cardiac-excitability-review.json","./elix-natriuretic-batch.js","./elix-theory-heart-failure.js","./elix-natriuretic-explorer.js","./elix-natriuretic.css","./data/natriuretic-balance-reading.json","./data/natriuretic-balance-review.json","./elix-nitrate-batch.js","./elix-theory-nitrates.js","./elix-nitrate-cinema.js","./elix-nitrate-cinema.css","./data/nitrate-cgmp-reading.json","./data/nitrate-cgmp-review.json","./elix-raas-batch.js","./elix-theory-raas.js","./elix-raas-cinema.js","./elix-raas-cinema.css","./data/raas-kinins-reading.json","./data/raas-kinins-review.json","./elix-neuronal-batch.js","./elix-theory-neuronal.js","./elix-neuronal-cinema.js","./elix-neuronal-cinema.css","./data/neuronal-excitability-reading.json","./data/neuronal-excitability-review.json","./elix-herpes-batch.js","./elix-theory-herpes.js","./elix-herpes-cinema.js","./elix-herpes-cinema.css","./data/herpes-activation-reading.json","./data/herpes-activation-review.json","./elix-fungal-batch.js","./elix-theory-fungal.js","./elix-fungal-cinema.js","./elix-fungal-cinema.css","./data/fungal-barriers-reading.json","./data/fungal-barriers-review.json","./elix-cox-batch.js","./elix-theory-cox.js","./elix-cox-cinema.js","./elix-cox-cinema.css","./data/cox-prostanoids-reading.json","./data/cox-prostanoids-review.json","./elix-thrombin-batch.js","./elix-theory-thrombin.js","./elix-thrombin-cinema.js","./elix-thrombin-cinema.css","./data/thrombin-direct-reading.json","./data/thrombin-direct-review.json","./elix-platelet-batch.js","./elix-theory-platelet.js","./elix-platelet-cinema.js","./elix-platelet-cinema.css","./data/platelet-adp-reading.json","./data/platelet-adp-review.json","./elix-renal-loop-batch.js","./elix-theory-renal-loop.js","./elix-gastric-batch.js","./elix-theory-gastric.js","./elix-gastric-cinema.js","./elix-gastric-cinema.css","./data/gastric-secretion-reading.json","./data/gastric-secretion-review.json","./elix-renal-cinema.js","./elix-renal-cinema.css","./data/renal-loop-reading.json","./data/renal-loop-review.json","./elix-katp-batch.js","./elix-theory-katp.js","./elix-katp-cinema.js","./elix-katp-cinema.css","./data/katp-secretagogues-reading.json","./data/katp-secretagogues-review.json","./elix-incretin-batch.js","./elix-theory-incretins.js","./elix-incretin-cinema.js","./elix-incretin-cinema.css","./data/incretin-secretion-reading.json","./data/incretin-secretion-review.json","./elix-insulin-batch.js","./elix-insulin-cinema.js","./elix-insulin-cinema.css","./data/insulin-signaling-reading.json","./data/insulin-signaling-review.json","./elix-thyroid-synthesis-batch.js","./elix-thyroid-synthesis.js","./elix-thyroid-synthesis.css","./data/thyroid-synthesis-reading.json","./data/thyroid-synthesis-review.json","./elix-thyroid-replacement-batch.js","./data/thyroid-replacement-reading.json","./data/thyroid-replacement-review.json","./elix-nicotinic-cinema.js","./elix-nicotinic-cinema.css","./data/nicotinic-cinema-reading.json","./data/nicotinic-cinema-review.json","./elix-inhibitor-lifecycle.js","./elix-inhibitor-lifecycle.css","./elix-inhibitor-lifecycle-batch.js","./data/inhibitor-lifecycle-reading.json","./data/inhibitor-lifecycle-review.json","./elix-joint-exposure.js","./elix-joint-exposure.css","./elix-joint-exposure-batch.js","./data/joint-exposure-reading.json","./data/joint-exposure-review.json","./elix-inhibitor-roles-batch.js","./elix-inhibitor-roles.js","./elix-inhibitor-roles.css","./data/inhibitor-roles-reading.json","./data/inhibitor-roles-review.json","./elix-monobactam-batch.js","./elix-monobactam.js","./elix-monobactam.css","./data/monobactam-reading.json","./data/monobactam-review.json","./elix-carbapenem-batch.js","./elix-carbapenem.js","./elix-carbapenem.css","./data/carbapenem-reading.json","./data/carbapenem-review.json","./elix-ceph-safety-batch.js","./elix-ceph-safety.js","./elix-ceph-safety.css","./data/ceph-safety-reading.json","./data/ceph-safety-review.json",'./elix-ceph-pathways-batch.js','./elix-ceph-context-batch.js', './data/ceph-context-reading.json', './data/ceph-context-review.json', './elix-ceph-pathways.js','./elix-ceph-pathways.css','./data/ceph-pathways-reading.json','./data/ceph-pathways-review.json','./elix-cephalosporins-batch.js','./elix-cephalosporins-visuals.js','./elix-cephalosporins.css','./data/cephalosporins-reading.json','./data/cephalosporins-review.json','./elix-inhibitors-batch.js','./elix-inhibitors-visuals.js','./elix-inhibitors.css','./data/inhibitors-reading.json','./data/inhibitors-review.json','./data/news-evidence-review.json','./elix-news-tools.js','./elix-evidence-explorer.js','./elix-evidence.css','./elix-theory-evidence.js','./data/news-evidence-reading.json','./elix-penicillins-batch.js','./elix-penicillins-visuals.js','./elix-penicillins.css','./data/penicillins-reading.json','./data/penicillins-review.json','./elix-beta-lactam-batch.js','./elix-beta-lactam-visuals.js','./elix-beta-lactam.css','./data/beta-lactams-integrated-reading.json','./elix-theory-contraception.js',
  './elix-theory-menopause.js',
  './elix-theory-uterotonics.js',
  './elix-theory-thyroid.js',
  './elix-theory-bone.js', './elix-theory-antibacterials.js',
  './elix-theory-cell-wall.js',
  './data/cell-wall-reading.json',
  './data/cell-wall-review.json','./data/antibatterici-principi-reading.json','./data/antibatterici-principi-review.json','./elix-theory-anemia.js', './data/anemie-ferro-chelazione-reading.json', './data/anemie-ferro-chelazione-review.json',
  './data/rimodellamento-osseo-osteoporosi-reading.json',
  './data/rimodellamento-osseo-osteoporosi-review.json',
  './data/terapia-tiroidea-reading.json',
  './data/terapia-tiroidea-review.json',
  './data/utero-ossitocina-prostaglandine-reading.json',
  './data/utero-ossitocina-prostaglandine-review.json',
  './data/menopausa-terapia-ormonale-reading.json',
  './data/menopausa-terapia-ormonale-review.json','./data/contraccezione-ormonale-reading.json','./data/contraccezione-ormonale-review.json','./elix-theory-androgens.js','./data/androgeni-asse-gonadico-reading.json','./data/androgeni-asse-gonadico-review.json','./elix-theory-asthma.js','./data/asma-e-broncodilatatori-reading.json','./data/asma-e-broncodilatatori-review.json','./elix-theory-histamine.js','./data/istamina-antistaminici-reading.json','./data/istamina-antistaminici-review.json','./elix-theory-atopic.js','./data/dermatite-atopica-reading.json','./data/dermatite-atopica-review.json','./elix-theory-migraine.js','./elix-theory-ra.js','./data/artrite-reumatoide-reading.json','./data/artrite-reumatoide-review.json','./elix-theory-ibd.js','./data/mici-reading.json','./data/mici-review.json','./data/emicrania-reading.json','./data/emicrania-review.json','./elix-theory-opioids.js','./elix-opioid-explorer.js','./elix-opioid.css','./data/oppioidi-reading.json','./data/oppioidi-review.json','./data/depression-circuits-reading.json','./elix-theory-antidepressants.js','./elix-antidepressant-explorer.js','./elix-antidepressant.css','./data/antidepressivi-reading.json','./data/antidepressivi-review.json',
  './elix-theory-antibodies.js',
  './elix-theory-bioequivalence.js','./elix-bioequivalence-explorer.js','./elix-bioequivalence.css','./data/formulazioni-sali-bioequivalenza-reading.json','./data/formulazioni-sali-bioequivalenza-review.json',
  './elix-theory-interactions.js','./elix-transport-explorer.js','./elix-transport.css','./data/metabolismo-trasportatori-reading.json','./data/metabolismo-trasportatori-review.json',
  './elix-theory-pharmacogenomics.js','./elix-pgx-explorer.js','./elix-pgx.css','./data/farmacogenomica-reading.json','./data/farmacogenomica-review.json','./elix-antibody-explorer.js','./elix-antibody.css','./data/anticorpi-biologici-reading.json','./data/anticorpi-biologici-review.json','./elix-theory-rtk.js','./elix-rtk-explorer.js','./elix-rtk.css','./data/tirosinchinasi-reading.json','./data/tirosinchinasi-review.json','./elix-theory-complementary.js','./data/modelli-pk-reading.json','./data/modelli-pk-review.json','./data/gpcr-reading.json','./data/gpcr-review.json','./data/desensibilizzazione-tolleranza-reading.json','./data/desensibilizzazione-tolleranza-review.json','./elix-theory-foundations.js','./elix-theory-reader.js','./data/theory-foundations-reading.json','./elix-vibegron-batch.js','./elix-vibegron-visuals.js','./elix-vibegron.css','./elix-solifenacin-batch.js','./elix-solifenacin-visuals.js','./elix-solifenacin.css','./elix-mirabegron-batch.js','./elix-mirabegron-visuals.js','./elix-mirabegron.css',
  './elix-ponesimod-batch.js','./elix-ponesimod-visuals.js','./elix-ponesimod.css','./elix-ozanimod-batch.js','./elix-ozanimod-visuals.js','./elix-ozanimod.css','./elix-siponimod-batch.js','./elix-siponimod-visuals.js','./elix-siponimod.css','./elix-s1p-batch.js','./elix-s1p-visuals.js','./elix-s1p.css','./elix-axon-batch.js','./elix-axon-visuals.js','./elix-axon.css','./elix-lems-batch.js','./elix-lems-visuals.js','./elix-lems.css','./elix-ache-visuals.js','./elix-ache-batch.js','./elix-ache.css','./elix-nmj-visuals.js','./elix-nmj-batch.js','./elix-nmj.css','./elix-neuro-visuals.js','./elix-neuro-drugs.js','./elix-neuro.css','./elix-respiratory-batch.js','./elix-respiratory-visuals.js','./elix-respiratory.css','./elix-entry.js','./elix-migration.js','./elix-brand.css','./elix-brand.js','./assets/elix-pill-512.png','./assets/elix-pill-maskable-512.png','./eli-home.js','./eli-home.css','./eli-clinical-batch.js','./', './index.html', './styles.css', './app.js', './evidence-atlas.js', './elix-content-batches.js', './elix-essential-batch.js','./elix-alphabet-a.js','./elix-abc-continuation.js','./elix-batch-registry.js', './elix-coverage-audit.js', './evidence-atlas.css', './elix-studio.js', './elix-content.js', './elix-expanded-chapters.js', './elix-expanded-questions.js', './elix-deep-drugs.js', './elix-rich-reader.js', './elix-research.js', './elix-targets.js', './elix-extra-cases.js', './italian-names.js', './elix-studio.css', './elix-deep.css', './elix-verified.js', './elix-verified.css', './elix-pharma-labs.js', './elix-pk-reviewed.js', './elix-pk-reviewed.css', './data/pk-reviewed.json', './elix-structure-visuals.js', './elix-clean-sheets.css', './elix-usability.js', './elix-audit.css', './elix-pharma-labs.css', './elix-09-content.js', './data/verified/index.json', './receptors.js', './elix-focus.css', './data/catalog.json', './data/registry.json', './data/editorial.json', './data/labels-index.json', './data/news.json', './assets/heparin-subunits.jpg', './manifest.webmanifest', './assets/elix-pill-original.svg', './assets/elix-pill-192.png'];
// Keep the old worker active until every file of the new release is cached.
// A temporary failed request must not abandon an otherwise usable update.
async function cacheRelease(){
 const cache=await caches.open(CACHE);
 let next=0,failure;
 async function worker(){
  while(next<FILES.length&&!failure){
   const file=FILES[next++];
   for(let attempt=0;attempt<3;attempt++){
    const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),15000);
    try{
     const response=await fetch(new Request(file,{cache:'reload',signal:controller.signal}));
     if(!response.ok)throw new Error('Offline asset '+file+': HTTP '+response.status);
     await cache.put(file,response);break;
    }catch(error){
     if(attempt===2){failure=error;break;}
     await new Promise(resolve=>setTimeout(resolve,500*(attempt+1)));
    }finally{clearTimeout(timeout);}
   }
  }
 }
 await Promise.all(Array.from({length:6},()=>worker()));
 if(failure){await caches.delete(CACHE);throw failure;}
}
self.addEventListener('install', event => {
 event.waitUntil(cacheRelease().then(()=>self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(CACHE_PREFIX)&&k!==CACHE&&k!==RUNTIME).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
async function networkWithTimeout(request){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),4500);
 try{return await fetch(request,{cache:'no-cache',signal:controller.signal});}finally{clearTimeout(timer);}
}
async function cacheRuntime(request,response){
 if(!response.ok)return;
 const cache=await caches.open(RUNTIME);await cache.put(request,response);
 const keys=await cache.keys();for(const key of keys.slice(0,Math.max(0,keys.length-MAX_RUNTIME)))await cache.delete(key);
}
self.addEventListener('fetch', event => {
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url),scope=new URL(self.registration.scope);
 if(url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 event.respondWith((async()=>{
  const core=await caches.open(CACHE);
  const coreHit=await core.match(event.request);
  // All versioned assets belong to this worker's atomic shell snapshot.
  if(coreHit)return coreHit;
  try{
   const response=await networkWithTimeout(event.request);
   if(response.ok){event.waitUntil(cacheRuntime(event.request,response.clone()).catch(()=>{}));return response;}
   const saved=await caches.match(event.request);return saved||response;
  }catch(error){
   const saved=await caches.match(event.request);if(saved)return saved;
   if(event.request.mode==='navigate'){const shell=await core.match('./index.html');if(shell)return shell;}
   return new Response('Contenuto non disponibile offline. Riconnettiti e riprova.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
  }
 })());
});
