import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {CARB_BATCH as b,expandCarbMeropenem} from '../elix-carbapenem-batch.js';
import {CARB_CASES as cases,carbDiagram} from '../elix-carbapenem.js';
import {THEORY_CELL_WALL as c} from '../elix-theory-cell-wall.js';
import {appendAllContentBatches} from '../elix-batch-registry.js';
const text=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'),json=f=>JSON.parse(text(f));
const ed=json('data/editorial.json'),pk=json('data/pk-reviewed.json'),cat=json('data/catalog.json');appendAllContentBatches(ed,pk);
assert.deepEqual([cat.molecules.length,ed.drugs.length,pk.profiles.length],[4230,174,103]);
assert.deepEqual(b.drugs.map(d=>d.chembl),['CHEMBL148','CHEMBL766','CHEMBL3112741','CHEMBL1359']);
for(const d of b.drugs){assert.ok(cat.molecules.some(x=>x.id===d.chembl));assert.equal(ed.drugs.filter(x=>x.chembl===d.chembl).length,1);for(const r of d.references)assert.ok(b.sources.some(s=>s.id===r.id));}
assert.deepEqual(b.drugs.filter(d=>['cilastatina','relebactam'].includes(d.id)).map(d=>d.targets),[[],[]]);
const before=JSON.stringify(ed);expandCarbMeropenem(ed);assert.equal(JSON.stringify(ed),before);
const [m,e]=b.profiles;assert.equal(m.metrics.halfLife.values[0].value,1);assert.equal(e.metrics.halfLife.values[0].value,4);assert.equal(m.metrics.excretion.values[0].value,70);assert.equal(e.metrics.excretion.values[0].value,38);assert.match(e.metrics.excretion.detail,/80% della dose/);assert.deepEqual(e.metrics.proteinBinding.values.map(v=>v.value),[95,92]);assert.match(e.metrics.metabolites.detail,/non ne specifica/);
for(const p of b.profiles){assert.equal(Object.keys(p.metrics).length,6);for(const metric of Object.values(p.metrics)){assert.ok(metric.context&&metric.measurementType&&metric.substance);assert.deepEqual(metric.sourceIds,p.sourceIds);}}
assert.equal(cases.roles.variants.kpc.blocked,true);assert.equal(cases.roles.variants.ndm.blocked,false);
let n=0;for(const [key,c] of Object.entries(cases))for(const [id,v] of Object.entries(c.variants)){n++;for(const chembl of v.ids)assert.ok(ed.drugs.some(d=>d.chembl===chembl));for(let step=0;step<3;step++){const svg=carbDiagram(key,id,step);assert.match(svg,/role="img"/);assert.doesNotMatch(svg,/undefined|NaN/);}for(const id of c.sources)assert.ok(b.sources.some(s=>s.id===id));}assert.equal(n,8);
assert.match(carbDiagram('roles','ndm',2),/Nessuna inibizione/);assert.doesNotMatch(carbDiagram('roles','kpc',2),/Nessuna inibizione/);assert.match(carbDiagram('valproate','combined',2),/carb-limited/);assert.doesNotMatch(carbDiagram('valproate','baseline',2),/carb-limited/);assert.throws(()=>carbDiagram('roles','pbp',3));
const l=json('data/carbapenem-reading.json');assert.deepEqual(l.sources[0].fullTextReadPages,[106,107,108,109,110,111,112,113,114,115]);assert.deepEqual(l.sources[0].integratedPages,[108,109,110,111,112]);assert.equal(l.clinicalValidation,false);assert.equal(l.newReadPdfPages,10);assert.equal(json('data/news.json').items.length,24);
assert.deepEqual([c.sections.length,c.checks.length],[47,50]);assert.equal(json('data/inhibitor-lifecycle-review.json').moduleSha256,createHash('sha256').update(text('elix-theory-cell-wall.js')).digest('hex'));
for(const f of ['elix-carbapenem-batch.js','elix-carbapenem.js','elix-carbapenem.css','data/carbapenem-reading.json','data/carbapenem-review.json']){assert.ok(text('sw.js').includes('./'+f));assert.doesNotMatch(text(f),/\/Users\/|D['’]Avolio|Serpe|Collino|sbobin/i);}
console.log('CARBAPENEM_PASS: 4 new summaries, 1 expanded, 2 scoped PK profiles, 8 qualitative paths, 4 chapter sections. No new identity or news.');
