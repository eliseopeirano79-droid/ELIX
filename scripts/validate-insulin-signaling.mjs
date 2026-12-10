import assert from 'node:assert/strict';
import fs from 'node:fs';
import {INSULIN_BATCH as batch} from '../elix-insulin-batch.js';
import {insulinState,INSULIN_STAGES} from '../elix-insulin-cinema.js';
import {appendAllContentBatches} from '../elix-batch-registry.js';
import {reviewedProfiles} from '../elix-pk-reviewed.js';
import {ADDITIONAL_TARGETS} from '../elix-targets.js';
import {THEORY_RTK as chapter} from '../elix-theory-rtk.js';
import {renderBatchPharmacology} from '../elix-content-batches.js';
const text=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'),read=f=>JSON.parse(text(f));
const e=read('data/editorial.json'),p=read('data/pk-reviewed.json'),catalog=read('data/catalog.json');appendAllContentBatches(e,p);
assert.equal(INSULIN_STAGES.length,6);
for(let n=0;n<6;n++){const s=insulinState(n);if(s.transport)assert.ok(s.glut4&&s.signal&&s.bound);if(s.glut4)assert.ok(s.phosphorylated);assert.equal(s.transport,n===5);assert.equal(s.glut4,n>=4);}
for(const n of [-1,6,.5,NaN,'2',null])assert.throws(()=>insulinState(n),RangeError);
assert.match(insulinState(0).text,/già un complesso α₂β₂/);assert.match(insulinState(2).text,/non una tirosin-chinasi/);assert.match(insulinState(5).text,/non attraverso INSR/);
assert.equal(batch.drugs.length,3);assert.equal(batch.profiles.length,0);assert.equal(e.drugs.length,183);assert.equal(p.profiles.length,110);
for(const d of batch.drugs){assert.equal(e.drugs.filter(x=>x.chembl===d.chembl).length,1);const m=catalog.molecules.find(x=>x.id===d.chembl);assert.ok(m);assert.equal(reviewedProfiles(m,p).length,0);assert.deepEqual(d.targets,['INSR']);assert.ok(d.references.every(r=>batch.sources.some(s=>s.id===r.id)));assert.match(renderBatchPharmacology(d,batch.sources),/#\/cinema\/INSR/);}
assert.match(batch.drugs.find(d=>d.id==='insulina-glargine').mechanism,/M1/);
assert.doesNotMatch(renderBatchPharmacology({...batch.drugs[0],learningCinema:[{id:'javascript:alert(1)',label:'bad'}]},batch.sources),/href="#\/cinema\/javascript/);
assert.equal(ADDITIONAL_TARGETS.INSR.chapter,chapter.id);assert.equal(chapter.sections.length,21);assert.equal(chapter.checks.length,11);
const ledger=read('data/insulin-signaling-reading.json');assert.equal(ledger.fullCorpusRead,false);assert.equal(ledger.clinicalValidation,false);assert.deepEqual(ledger.sources[0].fullExtractedTextRead,[856,857,858,859,860,861,862]);assert.deepEqual(ledger.sources[0].figuresReviewed,[857,858]);
for(const f of ['elix-insulin-batch.js','elix-insulin-cinema.js','elix-insulin-cinema.css','data/insulin-signaling-reading.json','data/insulin-signaling-review.json']){assert.ok(text('sw.js').includes('./'+f));assert.ok(!text(f).includes('/Users/'));}
console.log('INSULIN_PASS: 6 stages; separate receptor/transporter; 3 existing identities, 0 inferred PK, bounded reading and linked theory.');
