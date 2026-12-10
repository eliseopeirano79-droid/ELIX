import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {THYROID_REPLACEMENT_BATCH as b} from '../elix-thyroid-replacement-batch.js';
import {appendAllContentBatches} from '../elix-batch-registry.js';
import {reviewedProfiles,renderReviewedPK,PK_FIELDS} from '../elix-pk-reviewed.js';
import {ADDITIONAL_TARGETS} from '../elix-targets.js';
import {THEORY_THYROID} from '../elix-theory-thyroid.js';
const text=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'),read=f=>JSON.parse(text(f));
const ed=read('data/editorial.json'),pk=read('data/pk-reviewed.json'),cat=read('data/catalog.json');
appendAllContentBatches(ed,pk);
assert.deepEqual([cat.molecules.length,ed.drugs.length,pk.profiles.length],[4232,182,109]);
assert.equal(new Set(ed.drugs.map(d=>d.chembl)).size,182);
assert.deepEqual(b.drugs.map(d=>d.chembl),['CHEMBL1624','CHEMBL1544']);
for(const d of b.drugs){
 assert.deepEqual(d.targets,['THR']);assert.equal(ed.drugs.filter(x=>x.chembl===d.chembl).length,1);
 const p=b.profiles.find(p=>p.applicableMoleculeIds.includes(d.chembl));
 assert.equal(reviewedProfiles(cat.molecules.find(m=>m.id===d.chembl),pk).length,1);
 for(const [key] of PK_FIELDS){const m=p.metrics[key];assert.ok(m.summary&&m.context&&m.measurementType&&m.substance);assert.deepEqual(m.sourceIds,[p.id]);}
 assert.equal((renderReviewedPK(p,pk).match(/data-pk-metric=/g)||[]).length,6);
 for(const salt of cat.molecules.filter(m=>m.parent===d.chembl&&m.id!==m.parent))assert.equal(reviewedProfiles(salt,pk).length,0,'No inherited product PK: '+salt.id);
 for(const ref of d.references)assert.ok(b.sources.some(s=>s.id===ref.id));
}
const [t4,t3]=b.profiles;
assert.match(t4.metrics.halfLife.measurementType,/circolante.*sani/);
assert.match(t3.metrics.halfLife.measurementType,/biologica/);
assert.equal(t3.metrics.halfLife.values[0].value,2.5);
for(const p of b.profiles){assert.equal(p.metrics.bioavailability.dataStatus,'not-reported');assert.deepEqual(p.metrics.bioavailability.values,[]);}
assert.match(t3.metrics.bioavailability.detail,/95% assorbito in 4 ore/);
assert.match(b.drugs[1].clinical,/NICE.*non.*routine/);
assert.equal(ADDITIONAL_TARGETS.THR.chapter,THEORY_THYROID.id);
assert.match(ADDITIONAL_TARGETS.THR.insight,/non sono il recettore del TSH/);
assert.equal(THEORY_THYROID.sections.length,27);assert.equal(THEORY_THYROID.checks.length,33);
const section=THEORY_THYROID.sections.find(s=>s.id==='dati-di-prodotto-t4-t3');
assert.match(section.text,/assorbimento.*biodisponibilità assoluta/s);assert.deepEqual(section.targetLinks.map(t=>t.id),['THR']);
const reading=read('data/thyroid-replacement-reading.json'),review=read('data/thyroid-replacement-review.json');
assert.equal(reading.newUniqueTextPages,0);assert.equal(reading.fullBooksOrCoursesRead,false);assert.equal(review.independentClinicalReview,false);
// Shared atlas modules can gain unrelated targets. Preserve thyroid behavior below;
// immutable thyroid source modules still retain their recorded byte hashes.
for(const [file,hash]of Object.entries(review.moduleSha256))if(!['elix-targets.js','receptors.js'].includes(file))assert.equal(createHash('sha256').update(text(file)).digest('hex'),hash,file);
globalThis.document={addEventListener(){},getElementById(){return null}};
const {createReceptorAtlas}=await import('../receptors.js');
const thyroidHTML=createReceptorAtlas({drugs:ed.drugs,refresh(){}}).route('receptors','THR');
for(const d of b.drugs)assert.ok(thyroidHTML.includes('#/drug/'+d.id));
assert.ok(thyroidHTML.includes('#/textbook/'+THEORY_THYROID.id));
for(const f of ['elix-thyroid-replacement-batch.js','data/thyroid-replacement-reading.json','data/thyroid-replacement-review.json'])assert.ok(text('sw.js').includes('./'+f));
assert.equal(read('data/news.json').items.length,32);
console.log('THYROID_REPLACEMENT_PASS: two existing identities, two summaries, two product PK contexts, one nuclear receptor family, one new section; no salt inheritance or absorption-as-F.');
