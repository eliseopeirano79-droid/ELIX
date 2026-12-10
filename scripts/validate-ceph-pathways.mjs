import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {CEPH_PATHWAYS_BATCH as b} from '../elix-ceph-pathways-batch.js';
import {PATHWAYS,pathwayState,pathwayDiagram} from '../elix-ceph-pathways.js';
import {appendAllContentBatches} from '../elix-batch-registry.js';
import {THEORY_CELL_WALL as c} from '../elix-theory-cell-wall.js';
const text=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8'),json=f=>JSON.parse(text(f));
const ed=json('data/editorial.json'),pk=json('data/pk-reviewed.json'),cat=json('data/catalog.json');appendAllContentBatches(ed,pk);
assert.deepEqual([cat.molecules.length,ed.drugs.length,pk.profiles.length],[4232,178,106]);
assert.deepEqual(b.drugs.map(d=>d.chembl),['CHEMBL1727','CHEMBL1095930','CHEMBL3989974']);
for(const d of b.drugs){assert.ok(cat.molecules.some(m=>m.id===d.chembl));assert.equal(ed.drugs.filter(m=>m.chembl===d.chembl).length,1);for(const r of d.references)assert.ok(b.sources.some(s=>s.id===r.id));}
assert.deepEqual(b.profiles.map(p=>p.applicableMoleculeIds),[['CHEMBL1095930'],['CHEMBL3989974']]);
for(const p of b.profiles){assert.equal(Object.keys(p.metrics).length,6);for(const m of Object.values(p.metrics)){assert.ok(m.context&&m.substance&&m.measurementType);for(const id of m.sourceIds)assert.ok(b.sources.some(s=>s.id===id));}}
const u=b.profiles[0].metrics,f=b.profiles[1].metrics;
assert.equal(u.bioavailability.dataStatus,'not-reported');assert.deepEqual(u.bioavailability.values,[]);assert.match(u.halfLife.substance,/Cefuroxima/);assert.match(u.metabolism.detail,/non viene metabolizzata/);
assert.match(f.metabolism.values[0].denominator,/AUC plasmatica/);assert.equal(f.metabolism.values[0].value,92.3);assert.equal(f.metabolites.values[0].value,4.7);
assert.deepEqual(f.excretion.values.map(v=>v.value),[90.6,98.6,2.8]);assert.notEqual(f.excretion.values[0].substance,f.excretion.values[1].substance);assert.doesNotMatch(b.drugs[2].clinical,/prima scelta|superiore/);assert.match(b.drugs[2].critical,/maggiore mortalità/);
let states=0;for(const [mode,path] of Object.entries(PATHWAYS))for(const [scenario,config] of Object.entries(path.scenarios))for(let i=0;i<4;i++){
 const s=pathwayState(mode,scenario,i),svg=pathwayDiagram(mode,scenario,i);assert.equal(s.obstacleReached,config.obstacle!==undefined&&i>=config.obstacle);assert.equal(s.drug,path.drug);assert.ok(svg.includes('aria-label='));assert.doesNotMatch(svg,/undefined|NaN/);assert.equal(svg.includes('class="path-obstacle"'),s.obstacleReached);states++;
}
assert.equal(states,24);for(const args of [['other','normal',0],['host','enzyme',0],['host','normal',4],['host','normal',.5]])assert.throws(()=>pathwayState(...args),RangeError);
const l=json('data/ceph-pathways-reading.json'),r=json('data/inhibitor-lifecycle-review.json');assert.deepEqual([l.newReadPdfPages,l.newPartialPages,l.newVisualInspections,l.reusedPreviouslyReadPages],[5,1,6,3]);
const dab=l.sources.find(s=>s.id==='DAB'),app=l.sources.find(s=>s.id==='FII-B');assert.deepEqual(dab.fullTextReadPages,[91,92,93,94,95]);assert.deepEqual(dab.visuallyCheckedPages,dab.fullTextReadPages);assert.deepEqual(dab.imageOnlyTextReadPages,[92]);assert.deepEqual(app.fullTextReadPages,[]);assert.deepEqual(app.partialPages,[39]);assert.deepEqual(app.integratedPages,[]);assert.equal(app.integratedExcerpts[0].page,39);assert.equal(l.duplicateFigure.countedAsTwoOriginalFigures,false);assert.equal(l.fullCorpusRead,false);assert.equal(l.clinicalValidation,false);assert.ok(l.officialSources.every(s=>s.fullDocumentRead===false));
assert.deepEqual([c.sections.length,c.checks.length],[47,50]);assert.equal(r.moduleSha256,createHash('sha256').update(text('elix-theory-cell-wall.js')).digest('hex'));assert.equal(r.independentClinicalReview,false);
for(const f of ['elix-ceph-pathways.js','elix-ceph-pathways-batch.js','elix-ceph-pathways.css','data/ceph-pathways-reading.json','data/ceph-pathways-review.json']){assert.ok(text('sw.js').includes('./'+f));assert.doesNotMatch(text(f),/\/Users\/|D['’]Avolio|Serpe|Collino|sbobin/i);}
console.log('CEPH_PATHWAYS_PASS: 3 summaries, 2 scoped PK profiles, 24 pathway states, partial and duplicate source coverage distinguished.');
