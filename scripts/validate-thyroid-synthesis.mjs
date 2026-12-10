import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {THYROID_SYNTHESIS_BATCH as b} from '../elix-thyroid-synthesis-batch.js';
import {THYROID_DRUGS,THYROID_CAUSES,thyroidSynthesis} from '../elix-thyroid-synthesis.js';
import {appendAllContentBatches} from '../elix-batch-registry.js';
import {reviewedProfiles,PK_FIELDS} from '../elix-pk-reviewed.js';
import {ADDITIONAL_TARGETS} from '../elix-targets.js';
import {THEORY_THYROID as t} from '../elix-theory-thyroid.js';
const text=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'),read=f=>JSON.parse(text(f));
const e=read('data/editorial.json'),p=read('data/pk-reviewed.json'),cat=read('data/catalog.json');appendAllContentBatches(e,p);
assert.deepEqual([cat.molecules.length,e.drugs.length,p.profiles.length],[4231,176,106]);
assert.equal(new Set(e.drugs.map(d=>d.chembl)).size,176);
assert.deepEqual(b.drugs.map(d=>d.chembl),['CHEMBL1515','CHEMBL1518','CHEMBL508102']);
assert.equal(b.profiles.length,1);const pk=b.profiles[0];assert.deepEqual(pk.applicableMoleculeIds,['CHEMBL1518']);
assert.deepEqual(pk.metrics.halfLife.values[0].range,[1,3]);assert.deepEqual(pk.metrics.bioavailability.values[0].range,[50,75]);assert.equal(pk.metrics.proteinBinding.values[0].value,80);
for(const [field] of PK_FIELDS){const m=pk.metrics[field];assert.ok(m.summary&&m.measurementType&&m.context&&m.substance);assert.deepEqual(m.sourceIds,[pk.id]);}
for(const d of b.drugs){assert.equal(e.drugs.filter(x=>x.chembl===d.chembl).length,1);assert.deepEqual(d.targets,['TPO']);assert.ok(d.references.every(ref=>b.sources.some(s=>s.id===ref.id)));assert.equal(reviewedProfiles(cat.molecules.find(m=>m.id===d.chembl),p).length,d.id==='propiltiouracile'?1:0);}
assert.match(ADDITIONAL_TARGETS.TPO.kind,/Enzima/);assert.equal(ADDITIONAL_TARGETS.TPO.chapter,t.id);
let states=0;
for(const drug of Object.keys(THYROID_DRUGS))for(const cause of Object.keys(THYROID_CAUSES))for(let step=0;step<4;step++){
 const s=thyroidSynthesis(drug,cause,step);assert.equal(s.storesPersist,true);assert.equal(s.prodrug,drug==='carbimazole');assert.equal(s.tpoInhibited,drug!=='reference');assert.equal(s.conversionReduced,drug==='ptu');assert.equal(s.causalSynthesisTarget,cause==='synthesis'&&drug!=='reference');assert.ok(s.title&&s.description);assert.match(s.releaseCause,cause==='destructive'?/Danno/:/Riserva/);states++;
}
assert.equal(states,32);for(const args of [['other','synthesis',0],['ptu','other',0],['ptu','synthesis',4],['ptu','synthesis',-1],['ptu','synthesis',1.5]])assert.throws(()=>thyroidSynthesis(...args),RangeError);
assert.equal(t.sections.length,27);assert.equal(t.checks.length,33);assert.equal(t.moleculeLinks.length,7);assert.equal(t.sections.find(s=>s.id==='tionamidi-sintesi-riserva-conversione').thyroidSynthesisLab,true);
const reading=read('data/thyroid-synthesis-reading.json'),review=read('data/thyroid-synthesis-review.json');assert.equal(reading.newUniqueTextPages,0);assert.equal(reading.fullBooksOrCoursesRead,false);assert.equal(review.independentClinicalReview,false);
for(const [f,h] of Object.entries(review.moduleSha256))if(!['elix-targets.js','receptors.js'].includes(f))assert.equal(createHash('sha256').update(text(f)).digest('hex'),h,f);
for(const f of ['elix-thyroid-synthesis.js','elix-thyroid-synthesis-batch.js','elix-thyroid-synthesis.css','data/thyroid-synthesis-reading.json','data/thyroid-synthesis-review.json'])assert.ok(text('sw.js').includes('./'+f));
assert.equal(read('data/news.json').items.length,28);
globalThis.document={addEventListener(){},getElementById(){return null}};
const {createReceptorAtlas}=await import('../receptors.js');
const thyroidHTML=createReceptorAtlas({drugs:e.drugs,refresh(){}}).route('receptors','TPO');
for(const d of b.drugs)assert.ok(thyroidHTML.includes('#/drug/'+d.id));
assert.ok(thyroidHTML.includes('#/textbook/'+t.id));
console.log('THYROID_SYNTHESIS_PASS:32 model states,3 summaries,1 scoped PK,1 enzyme,1 linked chapter extension; store and identity separation.');
