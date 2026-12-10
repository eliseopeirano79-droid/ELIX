import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {katpState,KATP_STAGES} from '../elix-katp-cinema.js';
import {KATP_BATCH} from '../elix-katp-batch.js';
import {THEORY_KATP} from '../elix-theory-katp.js';
import {THEORY_INCRETINS} from '../elix-theory-incretins.js';
import {appendAllContentBatches} from '../elix-batch-registry.js';
import {ADDITIONAL_TARGETS} from '../elix-targets.js';
const text=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'),read=f=>JSON.parse(text(f));
assert.equal(KATP_STAGES.length,6);
for(const glucose of ['low','raised'])for(const mode of ['none','su','glinide']){
 let prior=katpState(0,glucose,mode);
 for(let step=0;step<6;step++){
  const s=katpState(step,glucose,mode);
  if(s.release)assert.ok(s.calcium&&s.depolarized&&s.closed&&step===5);
  if(s.calcium)assert.ok(s.depolarized&&step>=4);
  if(s.depolarized)assert.ok(s.closed&&step>=3);
  if(s.closed)assert.ok(s.drug||s.metabolic);
  if(glucose==='low'&&mode==='none')assert.ok(!s.closed&&!s.release);
  if(step===5&&glucose==='low'&&mode!=='none')assert.equal(s.outcome,'drug-stimulus');
  for(const field of ['closed','depolarized','calcium','release'])if(prior[field])assert.ok(s[field]);
  prior=s;
 }
}
for(const args of [[-1],[6],[.5],[NaN],['2'],[2,'invalid'],[2,'low',true]])assert.throws(()=>katpState(...args),RangeError);
const e=read('data/editorial.json'),p=read('data/pk-reviewed.json'),catalog=read('data/catalog.json');appendAllContentBatches(e,p);
assert.equal(e.drugs.length,182);assert.equal(p.profiles.length,109);assert.equal(KATP_BATCH.drugs.length,3);assert.equal(KATP_BATCH.profiles.length,0);
for(const d of KATP_BATCH.drugs){assert.ok(catalog.molecules.some(m=>m.id===d.chembl));assert.equal(e.drugs.filter(m=>m.chembl===d.chembl).length,1);assert.deepEqual(d.targets,['KATP_BETA']);assert.ok(d.references.length>=2);}
assert.deepEqual(THEORY_KATP.sections.slice(6),THEORY_INCRETINS.sections);assert.deepEqual(THEORY_KATP.checks.slice(4),THEORY_INCRETINS.checks);assert.equal(THEORY_KATP.sections.length,18);assert.equal(THEORY_KATP.checks.length,10);assert.equal(ADDITIONAL_TARGETS.KATP_BETA.chapter,THEORY_KATP.id);
for(const s of THEORY_KATP.sections.slice(0,6))for(const id of s.refs)assert.ok(THEORY_KATP.references.some(r=>r.id===id));
const ledger=read('data/katp-secretagogues-reading.json');assert.equal(ledger.fullCorpusRead,false);assert.equal(ledger.clinicalValidation,false);assert.equal(ledger.deduplication.newTextPages,14);assert.equal(ledger.deduplication.reusedTextPages,2);assert.equal(ledger.deduplication.newVisuallyInspectedPages,9);
const review=read('data/katp-secretagogues-review.json');assert.equal(review.independentClinicalReview,false);for(const [f,h] of Object.entries(review.moduleHashes))assert.equal(createHash('sha256').update(text(f)).digest('hex'),h);
for(const f of [...Object.keys(review.moduleHashes),'data/katp-secretagogues-reading.json','data/katp-secretagogues-review.json']){assert.ok(text('sw.js').includes('./'+f));assert.ok(!text(f).includes('/Users/'));}
console.log('KATP_PASS: 36 causal contexts, three existing identities with new summaries, no inferred PK; 12 previous sections and 6 checks preserved.');
