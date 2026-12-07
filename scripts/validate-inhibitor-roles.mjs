import assert from 'node:assert/strict';
import fs from 'node:fs';import {createHash} from 'node:crypto';
import {ROLE_BATCH,expandRolesCefepime} from '../elix-inhibitor-roles-batch.js';
import {roleState,roleDiagram,ROLE_PAIRS} from '../elix-inhibitor-roles.js';
import {appendAllContentBatches} from '../elix-batch-registry.js';
import {THEORY_CELL_WALL as c} from '../elix-theory-cell-wall.js';
const text=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'),json=f=>JSON.parse(text(f));
const e=json('data/editorial.json'),p=json('data/pk-reviewed.json'),cat=json('data/catalog.json');appendAllContentBatches(e,p);
assert.deepEqual([cat.molecules.length,e.drugs.length,p.profiles.length],[4226,174,101]);
assert.deepEqual(ROLE_BATCH.drugs.map(d=>d.chembl),['CHEMBL403','CHEMBL4298137','CHEMBL4458276']);
for(const d of ROLE_BATCH.drugs){assert.ok(cat.molecules.some(x=>x.id===d.chembl));assert.equal(e.drugs.filter(x=>x.chembl===d.chembl).length,1);}
assert.deepEqual(ROLE_BATCH.drugs[0].targets,['PBP_BACTERIAL']);for(const d of ROLE_BATCH.drugs.slice(1))assert.deepEqual(d.targets,[]);
const before=JSON.stringify(e);expandRolesCefepime(e);assert.equal(JSON.stringify(e),before);
for(const pair of Object.keys(ROLE_PAIRS))for(const component of ['antibiotic','inhibitor','both'])for(const barrier of ['enzyme','mbl','target']){
 const s=roleState(pair,component,barrier);
 assert.equal(s.targetEngaged,component==='both'&&barrier==='enzyme');
 assert.equal(s.enzymeBlocked,component!=='antibiotic'&&barrier!=='mbl');
 assert.equal(s.hydrolysis,component!=='inhibitor'&&(component==='antibiotic'||barrier==='mbl'));
 for(let step=0;step<3;step++){const svg=roleDiagram(pair,component,barrier,step);assert.match(svg,/role="img"/);assert.doesNotMatch(svg,/undefined|NaN/);assert.equal(svg.includes('roles-at-target'),step===2&&s.targetEngaged);}
}
assert.throws(()=>roleState('unknown','both','enzyme'));assert.throws(()=>roleDiagram('sulbactam','both','enzyme',3));
const [s,d,en]=ROLE_BATCH.profiles;assert.equal(s.metrics.halfLife.values[0].standardDeviation,1.16);assert.equal(d.metrics.proteinBinding.values[0].value,10);assert.equal(en.metrics.excretion.values[0].timeWindowHours,24);
const metrics=ROLE_BATCH.profiles.flatMap(x=>Object.values(x.metrics));assert.equal(metrics.length,18);assert.equal(metrics.filter(x=>x.dataStatus==='not-reported').length,3);for(const m of metrics)assert.ok(m.context&&m.substance&&m.sourceIds.length);
assert.deepEqual([c.sections.length,c.checks.length],[47,50]);assert.equal(json('data/inhibitor-lifecycle-review.json').moduleSha256,createHash('sha256').update(text('elix-theory-cell-wall.js')).digest('hex'));
const l=json('data/inhibitor-roles-reading.json');assert.deepEqual(l.sources[0].fullTextReadPages,[121,122,123,124,125]);assert.equal(l.clinicalValidation,false);
const n=json('data/news.json');assert.equal(n.items.length,16);const item=n.items.find(x=>x.id==='fda-2026-11-24-bacfenssi-colorectal');assert.match(item.summary,/45 kg/);assert.match(item.summary,/maggiore di 20 cm/);assert.match(item.result,/composito/);assert.match(item.access,/trial e prescrizione completa non riesaminati/);
for(const f of ['elix-inhibitor-roles-batch.js','elix-inhibitor-roles.js','elix-inhibitor-roles.css','data/inhibitor-roles-reading.json','data/inhibitor-roles-review.json']){assert.ok(text('sw.js').includes('./'+f));assert.doesNotMatch(text(f),/\/Users\/|D['’]Avolio|Serpe|Collino|sbobin/i);}
console.log('INHIBITOR_ROLES_PASS: 18 comparisons, 3 summaries, 3 PK contexts with 3 explicit gaps, 3 chapter sections and one news item.');

