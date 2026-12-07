import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {CEPH_SAFETY_BATCH as b,expandCephSafety} from '../elix-ceph-safety-batch.js';
import {SAFETY_CASES,safetyDiagram} from '../elix-ceph-safety.js';
import {THEORY_CELL_WALL as c} from '../elix-theory-cell-wall.js';
import {appendAllContentBatches} from '../elix-batch-registry.js';
const text=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'),json=f=>JSON.parse(text(f));
const ed=json('data/editorial.json'),pk=json('data/pk-reviewed.json'),cat=json('data/catalog.json');appendAllContentBatches(ed,pk);
assert.deepEqual([cat.molecules.length,ed.drugs.length,pk.profiles.length],[4226,174,103]);
assert.deepEqual(b.drugs.map(d=>d.chembl),['CHEMBL1644','CHEMBL158']);
for(const d of b.drugs){assert.ok(cat.molecules.some(x=>x.id===d.chembl));assert.equal(ed.drugs.filter(x=>x.chembl===d.chembl).length,1);for(const r of d.references)assert.ok(b.sources.some(s=>s.id===r.id));}
const before=JSON.stringify(ed);expandCephSafety(ed);assert.equal(JSON.stringify(ed),before);
const p=b.profiles[0];assert.deepEqual(p.applicableMoleculeIds,['CHEMBL186']);assert.equal(Object.keys(p.metrics).length,6);assert.equal(p.metrics.proteinBinding.values[0].value,16.4);assert.equal(p.metrics.halfLife.values[0].value,2);assert.equal(p.metrics.excretion.values[0].value,85);assert.match(p.metrics.metabolites.detail,/non è definita/);
for(const m of Object.values(p.metrics)){assert.ok(m.context&&m.measurementType&&m.substance);assert.deepEqual(m.sourceIds,['safety-cefepime-uk']);}
let n=0;for(const [key,c] of Object.entries(SAFETY_CASES))for(const [id,v] of Object.entries(c.variants)){n++;for(const chembl of v.ids)assert.ok(ed.drugs.some(d=>d.chembl===chembl));for(let step=0;step<3;step++){const svg=safetyDiagram(key,id,step);assert.match(svg,/role="img"/);assert.doesNotMatch(svg,/undefined|NaN/);}for(const id of c.sources)assert.ok(b.sources.some(s=>s.id===id));}assert.equal(n,7);
const regular=safetyDiagram('renal','regular',2),reduced=safetyDiagram('renal','reduced',2);assert.ok((regular.match(/safe-removed/g)||[]).length>(reduced.match(/safe-removed/g)||[]).length);
assert.equal(SAFETY_CASES.allergy.variants.amino.same,true);assert.equal(SAFETY_CASES.allergy.variants.mono.same,true);assert.equal(SAFETY_CASES.allergy.variants.distinct.same,false);assert.throws(()=>safetyDiagram('allergy','amino',-1));
const l=json('data/ceph-safety-reading.json'),s=l.sources[0];assert.deepEqual(s.fullTextReadPages,[101,102,103,104,105]);assert.deepEqual(s.integratedPages,[103,104,105]);assert.deepEqual(s.imageOnlyTextReadPages,[101]);assert.equal(l.clinicalValidation,false);assert.deepEqual(l.sources[1].reusedPreviouslyReadPages,[919,920]);assert.equal(json('data/news.json').items.length,16);
assert.deepEqual([c.sections.length,c.checks.length],[47,50]);assert.equal(json('data/inhibitor-lifecycle-review.json').moduleSha256,createHash('sha256').update(text('elix-theory-cell-wall.js')).digest('hex'));
for(const f of ['elix-ceph-safety-batch.js','elix-ceph-safety.js','elix-ceph-safety.css','data/ceph-safety-reading.json','data/ceph-safety-review.json']){assert.ok(text('sw.js').includes('./'+f));assert.doesNotMatch(text(f),/\/Users\/|D['’]Avolio|Serpe|Collino|sbobin/i);}
console.log('CEPH_SAFETY_PASS: 2 new summaries, 2 expanded, 1 scoped PK profile, 7 qualitative comparisons, 3 chapter sections. No new identity or news.');
