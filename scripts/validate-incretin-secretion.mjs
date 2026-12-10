import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {INCRETIN_BATCH as batch,expandIncretinSummaries} from '../elix-incretin-batch.js';
import {incretinState,INCRETIN_STAGES} from '../elix-incretin-cinema.js';
import {appendAllContentBatches} from '../elix-batch-registry.js';
import {ELIX_CHAPTERS} from '../elix-content.js';
import {THEORY_INCRETINS as chapter} from '../elix-theory-incretins.js';
import {EXPANDED_CHAPTERS} from '../elix-expanded-chapters.js';
import {ELI_CLINICAL_BATCH} from '../eli-clinical-batch.js';
import {ADDITIONAL_TARGETS} from '../elix-targets.js';
const text=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'),read=f=>JSON.parse(text(f));
const e=read('data/editorial.json'),p=read('data/pk-reviewed.json'),catalog=read('data/catalog.json');appendAllContentBatches(e,p);
assert.equal(INCRETIN_STAGES.length,6);
for(const glucose of ['low','raised'])for(const agonist of [true,false])for(let n=0;n<6;n++){
 const s=incretinState(n,glucose,agonist);if(s.release)assert.ok(s.trigger&&n===5);if(s.camp)assert.ok(s.bound&&agonist);if(glucose==='low')assert.equal(s.release,false);
 if(n===5)assert.equal(s.outcome,glucose==='low'?'attenuated':agonist?'amplified':'glucose-response');
}
for(const args of [[-1],[6],[.5],[NaN],['2'],[2,'invalid'],[2,'low',1]])assert.throws(()=>incretinState(...args),RangeError);
assert.equal(batch.drugs.length,1);assert.equal(batch.profiles.length,0);assert.equal(e.drugs.length,175);assert.equal(p.profiles.length,104);
assert.ok(catalog.molecules.some(m=>m.id===batch.drugs[0].chembl));assert.equal(e.drugs.filter(d=>d.chembl===batch.drugs[0].chembl).length,1);
for(const id of ['semaglutide','tirzepatide']){const d=e.drugs.find(d=>d.id===id),old=ELI_CLINICAL_BATCH.drugs.find(d=>d.id===id);for(const field of ['mechanism','clinical','critical'])assert.equal(d[field],old[field]);assert.ok(d.learning.body.startsWith(old.learning.body));assert.ok(d.targets.includes('GLP1R'));assert.ok(d.references.some(r=>r.id.endsWith('-eu')));}
const once=JSON.stringify(e);expandIncretinSummaries(e);assert.equal(JSON.stringify(e),once);
assert.equal(ELIX_CHAPTERS.length,69);assert.equal(ELIX_CHAPTERS.filter(c=>c.format==='extended').length,49);assert.equal(chapter.sections.length,12);assert.equal(chapter.checks.length,6);assert.deepEqual(chapter.sections.slice(8),EXPANDED_CHAPTERS.find(c=>c.id===chapter.id).sections);assert.ok(chapter.sections.slice(0,8).map(s=>s.text).join(' ').split(/\s+/).length>1400);
for(const s of chapter.sections.slice(0,8))for(const id of s.refs)assert.ok(chapter.references.some(r=>r.id===id));assert.equal(ADDITIONAL_TARGETS.GLP1R.chapter,chapter.id);
const ledger=read('data/incretin-secretion-reading.json');assert.equal(ledger.fullCorpusRead,false);assert.equal(ledger.clinicalValidation,false);assert.deepEqual(ledger.sources[0].reusedTextPages,[856]);assert.equal(ledger.sources[2].figuresReviewed.length,7);
const review=read('data/incretin-secretion-review.json');assert.equal(review.independentClinicalReview,false);for(const [f,h] of Object.entries(review.moduleHashes))assert.equal(createHash('sha256').update(text(f)).digest('hex'),h);
for(const f of ['elix-incretin-batch.js','elix-theory-incretins.js','elix-incretin-cinema.js','elix-incretin-cinema.css','data/incretin-secretion-reading.json','data/incretin-secretion-review.json']){assert.ok(text('sw.js').includes('./'+f));assert.ok(!text(f).includes('/Users/'));}
console.log('INCRETIN_PASS: 24 causal states, 1 new and 2 expanded summaries, 12 theory sections and 6 checks; bounded sources, no inferred PK.');
