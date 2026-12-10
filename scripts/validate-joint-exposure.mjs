import assert from 'node:assert/strict';import fs from 'node:fs';
import {jointExposure,jointCohort,jointGraph} from '../elix-joint-exposure.js';
import {appendAllContentBatches} from '../elix-batch-registry.js';
import {JOINT_BATCH,expandJointContexts} from '../elix-joint-exposure-batch.js';
const json=f=>JSON.parse(fs.readFileSync(new URL('../'+f,import.meta.url)));const e=json('data/editorial.json'),p=json('data/pk-reviewed.json');appendAllContentBatches(e,p);
assert.deepEqual([e.drugs.length,p.profiles.length],[175,104]);const before=JSON.stringify([e,p]);expandJointContexts(e);assert.equal(JSON.stringify([e,p]),before);
assert.equal(e.drugs.filter(d=>d.chembl==='CHEMBL2103872').length,1);assert.equal(JOINT_BATCH.drugs.length,1);
assert.ok(p.profiles.some(x=>x.id==='mono-avibactam-emblaveo-uk'));assert.ok(p.profiles.some(x=>x.id==='joint-avibactam-zavicefta-uk'));
for(const key of ['balanced','fastA','fastB']){
 const s=jointExposure(key,0);assert.deepEqual([s.a,s.b],[4,4]);assert.ok(s.both);
 const end=jointExposure(key,1);assert.equal(end.both,false);
 for(let t=0;t<=100;t++){const a=jointExposure(key,t/100),swap=jointExposure(key==='fastA'?'fastB':key==='fastB'?'fastA':key,t/100);assert.equal(a.a,swap.b);assert.equal(a.b,swap.a);assert.ok(a.overlap>=0&&a.overlap<=1);assert.doesNotMatch(jointGraph(key,t/100),/NaN|undefined/);}
}
assert.equal(jointExposure('balanced',.5).both,true);assert.equal(jointExposure('fastB',.5).both,false);assert.equal(jointExposure('balanced',2/3).aAbove,false);
for(const [same,n] of [[false,8],[true,9]]){const c=jointCohort(same);assert.equal(c.both,n);assert.deepEqual([c.a,c.b],[9,9]);assert.equal(c.rows.filter(r=>r.a&&r.b).length,n);}
assert.throws(()=>jointExposure('bad',0));assert.throws(()=>jointExposure('balanced',NaN));
const [ceft,tazo,caz,avi]=JOINT_BATCH.profiles;assert.equal(ceft.metrics.halfLife.values[0].value,3);assert.equal(tazo.metrics.metabolites.summary,'M1 inattivo');assert.equal(caz.metrics.excretion.values[0].timeWindowHours,24);assert.equal(avi.metrics.excretion.values[1].timeWindowHours,12);assert.equal(JOINT_BATCH.profiles.flatMap(x=>Object.values(x.metrics)).filter(x=>x.dataStatus==='not-reported').length,2);
assert.equal(json('data/news.json').items.length,26);console.log('JOINT_EXPOSURE_PASS: independent curves, marginal/joint distinction, product contexts, preserved avibactam context.');
