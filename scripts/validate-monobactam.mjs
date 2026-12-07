import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {MONO_BATCH,expandMonoAztreonam} from '../elix-monobactam-batch.js';
import {monoState,monoDiagram} from '../elix-monobactam.js';
import {appendAllContentBatches} from '../elix-batch-registry.js';
import {THEORY_CELL_WALL as c} from '../elix-theory-cell-wall.js';
const text=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'),json=f=>JSON.parse(text(f));
const e=json('data/editorial.json'),p=json('data/pk-reviewed.json'),cat=json('data/catalog.json');appendAllContentBatches(e,p);
assert.deepEqual([cat.molecules.length,e.drugs.length,p.profiles.length],[4226,174,101]);
assert.deepEqual(MONO_BATCH.drugs.map(d=>d.chembl),['CHEMBL1689063','CHEMBL3317857']);
for(const d of MONO_BATCH.drugs){assert.ok(cat.molecules.some(x=>x.id===d.chembl));assert.equal(e.drugs.filter(x=>x.chembl===d.chembl).length,1);assert.deepEqual(d.targets,[]);}
const before=JSON.stringify(e);expandMonoAztreonam(e);assert.equal(JSON.stringify(e),before);
// Expected enzyme outcomes, ordered without/with the matched inhibitor.
const outcomes={aztreonam:{none:[false,false],kpc:[true,false],ndm:[false,false],both:[true,false]},meropenem:{none:[false,false],kpc:[true,false],ndm:[true,true],both:[true,true]}};
for(const [pair,conditions] of Object.entries(outcomes))for(const [condition,expected] of Object.entries(conditions))for(const [i,on] of [false,true].entries()){
 const s=monoState(pair,condition,on);assert.equal(s.hydrolysed,expected[i]);assert.equal(s.kpcBlocked,on&&['kpc','both'].includes(condition));
 for(let step=0;step<3;step++){const svg=monoDiagram(pair,condition,on,step);assert.match(svg,/role="img"/);assert.doesNotMatch(svg,/undefined|NaN/);if(step===2)assert.equal(svg.includes('mono-interrupted'),expected[i]);}
}
assert.throws(()=>monoState('unknown','both',true));assert.throws(()=>monoDiagram('aztreonam','both',true,3));
const [a,v]=MONO_BATCH.profiles;assert.equal(a.metrics.proteinBinding.values[0].value,38);assert.equal(v.metrics.proteinBinding.values[0].value,8);assert.equal(a.metrics.excretion.values[0].timeWindowHours,8);assert.equal(v.metrics.excretion.values[0].min,83.8);
for(const x of MONO_BATCH.profiles){assert.equal(Object.keys(x.metrics).length,6);for(const m of Object.values(x.metrics)){assert.ok(m.context&&m.substance&&m.measurementType);assert.deepEqual(m.sourceIds,x.sourceIds);}}
assert.deepEqual([c.sections.length,c.checks.length],[47,50]);assert.equal(json('data/inhibitor-lifecycle-review.json').moduleSha256,createHash('sha256').update(text('elix-theory-cell-wall.js')).digest('hex'));
const l=json('data/monobactam-reading.json');assert.equal(l.newReadPdfPages,5);assert.deepEqual(l.sources[0].fullTextReadPages,[116,117,118,119,120]);assert.deepEqual(l.sources[0].reusedPreviouslyReadPages,[113,114,115]);assert.equal(l.clinicalValidation,false);assert.equal(json('data/news.json').items.length,16);
for(const f of ['elix-monobactam-batch.js','elix-monobactam.js','elix-monobactam.css','data/monobactam-reading.json','data/inhibitor-lifecycle-review.json']){assert.ok(text('sw.js').includes('./'+f));assert.doesNotMatch(text(f),/\/Users\/|D['’]Avolio|Serpe|Collino|sbobin/i);}
console.log('MONOBACTAM_PASS: 16 enzyme comparisons, 2 new summaries, expanded aztreonam, 2 PK contexts, 3 chapter sections.');
