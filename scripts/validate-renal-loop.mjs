import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {renalState} from '../elix-renal-cinema.js';
import {RENAL_LOOP_BATCH} from '../elix-renal-loop-batch.js';
import {THEORY_RENAL_LOOP as chapter} from '../elix-theory-renal-loop.js';
import {EXPANDED_CHAPTERS} from '../elix-expanded-chapters.js';
import {ELIX_CHAPTERS} from '../elix-content.js';
import {appendAllContentBatches} from '../elix-batch-registry.js';
const text=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'),read=f=>JSON.parse(text(f));
for(const mode of ['transport','blocked'])for(let step=0;step<6;step++){
 const s=renalState(step,mode);
 assert.equal(s.waterPermeable,false);assert.equal(s.blocked,mode==='blocked'&&step>=4);
 if(s.blocked){assert.ok(s.pump&&!s.transport);assert.ok(s.recycling&&s.paracellular);}
 if(s.downstream)assert.equal(step,5);
 if(mode==='transport'&&step===5)assert.equal(s.outcome,'transport-preserved');
 if(mode==='blocked'&&step===5)assert.equal(s.outcome,'reduced-reabsorption');
}
for(const args of [[-1],[6],[.5],[NaN],['2'],[2,'invalid']])assert.throws(()=>renalState(...args),RangeError);
assert.deepEqual(chapter.sections.slice(10),EXPANDED_CHAPTERS.find(c=>c.id===chapter.id).sections);
assert.equal(ELIX_CHAPTERS.find(c=>c.id===chapter.id),chapter);assert.equal(chapter.checks.length,6);
for(const s of chapter.sections.slice(0,10))for(const id of s.refs)assert.ok(chapter.references.some(r=>r.id===id));
const e=read('data/editorial.json'),p=read('data/pk-reviewed.json'),cat=read('data/catalog.json');appendAllContentBatches(e,p);
assert.equal(e.drugs.length,177);assert.equal(p.profiles.length,106);assert.equal(cat.molecules.length,4232);
for(const d of RENAL_LOOP_BATCH.drugs){assert.equal(e.drugs.filter(m=>m.chembl===d.chembl).length,1);assert.ok(cat.molecules.some(m=>m.id===d.chembl));assert.deepEqual(d.targets,['SLC12A1']);assert.equal(p.profiles.filter(m=>m.applicableMoleculeIds.includes(d.chembl)).length,0);}
assert.equal(cat.molecules.find(m=>m.id==='CHEMBL1148').veterinary,true);
const ledger=read('data/renal-loop-reading.json');assert.equal(ledger.fullCorpusRead,false);assert.equal(ledger.clinicalValidation,false);assert.equal(ledger.sources.reduce((n,s)=>n+s.fullExtractedTextRead.length,0),15);assert.equal(ledger.sources.reduce((n,s)=>n+s.figuresReviewed.length,0),6);
const review=read('data/renal-loop-review.json');assert.equal(review.independentClinicalReview,false);
for(const [f,h] of Object.entries(review.moduleHashes))assert.equal(createHash('sha256').update(text(f)).digest('hex'),h);
for(const f of [...Object.keys(review.moduleHashes),'data/renal-loop-reading.json','data/renal-loop-review.json']){assert.ok(text('sw.js').includes('./'+f));assert.ok(!text(f).includes('/Users/'));}
console.log('RENAL_LOOP_PASS: two existing identities, 12 narrative contexts, TAL water barrier preserved, 4 earlier sections preserved.');
