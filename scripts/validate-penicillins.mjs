import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {PENICILLINS_BATCH as batch} from '../elix-penicillins-batch.js';
import {PENICILLIN_COMPARISON,comparisonCards} from '../elix-penicillins-visuals.js';
import {appendAllContentBatches} from '../elix-batch-registry.js';
import {reviewedProfiles} from '../elix-pk-reviewed.js';
import {THEORY_CELL_WALL as c} from '../elix-theory-cell-wall.js';
const read=f=>JSON.parse(fs.readFileSync(new URL('../'+f,import.meta.url)));
const catalog=read('data/catalog.json'),ed=read('data/editorial.json'),pk=read('data/pk-reviewed.json');appendAllContentBatches(ed,pk);
assert.equal(catalog.molecules.length,4231);assert.equal(ed.drugs.length,176);assert.equal(pk.profiles.length,106);
const flu=catalog.molecules.find(m=>m.id==='CHEMBL222645');
assert.equal(flu.inchiKey,'UIOFUWFRIANQPC-JKIFEVAISA-N');assert.equal(flu.parent,flu.id);assert.equal(flu.formula,'C19H17ClFN3O5S');assert.equal(flu.provenance.curatedAddition,true);assert.equal(flu.provenance.maxPhaseReported,'3.0');
assert.equal(catalog.molecules.filter(m=>m.inchiKey===flu.inchiKey).length,1);
assert.equal(batch.drugs.length,3);assert.equal(batch.profiles.length,2);
for(const d of batch.drugs){assert.equal(ed.drugs.filter(x=>x.chembl===d.chembl).length,1);assert.ok(catalog.molecules.some(x=>x.id===d.chembl));for(const r of d.references)assert.ok(batch.sources.some(s=>s.id===r.id));}
for(const p of batch.profiles){assert.equal(Object.keys(p.metrics).length,6);assert.equal(reviewedProfiles({id:p.applicableMoleculeIds[0]},pk).filter(x=>x.id===p.id).length,1);assert.equal(reviewedProfiles({id:'UNREAD_SALT',parent:p.applicableMoleculeIds[0]},pk).length,0);assert.deepEqual(p.metrics.bioavailability.values,[]);assert.equal(p.metrics.bioavailability.dataStatus,'not-reported');for(const m of Object.values(p.metrics)){assert.ok(m.substance&&m.measurementType&&m.context);assert.ok(m.sourceIds.every(id=>batch.sources.some(s=>s.id===id)));}}
const v=batch.profiles[0],f=batch.profiles[1];
assert.equal(v.metrics.halfLife.values[0].unit,'min');assert.equal(v.metrics.halfLife.values[0].value,45);
assert.equal(v.metrics.excretion.values[0].collectionHours,10);assert.match(v.metrics.excretion.substance,/metabolita/);
assert.equal(f.metrics.excretion.values[0].collectionHours,8);assert.equal(f.metrics.excretion.values[0].value,65.5);
assert.match(f.metrics.excretion.values[0].denominator,/orale/);
assert.equal(PENICILLIN_COMPARISON.length,4);
for(const mode of ['food','resistance']){const html=comparisonCards(mode);for(const m of PENICILLIN_COMPARISON)assert.ok(html.includes('#/molecule/'+m.id));assert.doesNotMatch(html,/NaN|undefined/);}
assert.match(PENICILLIN_COMPARISON.find(m=>m.id==='CHEMBL1082').food,/non è compromesso/);
assert.match(batch.drugs.find(d=>d.id==='flucloxacillina').mechanism,/non copre.*meticillino/);
const ledger=read('data/penicillins-reading.json');let full=0,partial=0,visual=0,integrated=0;
for(const s of ledger.sources){full+=s.fullTextReadPages.length;partial+=s.partialPages.length;visual+=s.visuallyCheckedPages.length;integrated+=s.integratedPages.length;assert.equal(s.allContentsRead,false);assert.ok(s.fullTextReadPages.every(p=>!s.partialPages.includes(p)));assert.ok(s.integratedPages.every(p=>s.fullTextReadPages.includes(p)));}
assert.deepEqual([full,partial,visual,integrated],[7,1,8,5]);assert.equal(ledger.fullCorpusRead,false);assert.equal(ledger.clinicalValidation,false);
assert.equal(c.sections.length,47);assert.equal(c.checks.length,50);assert.equal(c.readingManifest,'./data/inhibitor-lifecycle-reading.json');
assert.equal(read('data/inhibitor-lifecycle-review.json').moduleSha256,createHash('sha256').update(fs.readFileSync(new URL('../elix-theory-cell-wall.js',import.meta.url))).digest('hex'));
for(const file of ['elix-penicillins-batch.js','elix-penicillins-visuals.js','elix-penicillins.css','data/penicillins-reading.json','data/penicillins-review.json'])assert.ok(fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8').includes('./'+file));
console.log('PENICILLINS_PASS',JSON.stringify({identities:1,summaries:3,profiles:2,fields:12,unquantifiedAbsoluteBioavailability:2,comparisons:1,expandedChapters:1,newFullPages:7,newPartialPages:1}));

