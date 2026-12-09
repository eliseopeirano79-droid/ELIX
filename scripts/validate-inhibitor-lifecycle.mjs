import assert from 'node:assert/strict';
import fs from 'node:fs';
import {inhibitorLifecycle,compareComponents,lifecycleGraphic} from '../elix-inhibitor-lifecycle.js';
import {LIFECYCLE_BATCH,expandLifecycleSummaries} from '../elix-inhibitor-lifecycle-batch.js';
import {appendAllContentBatches} from '../elix-batch-registry.js';
import {appendContentBatches} from '../elix-content-batches.js';
import {reviewedProfiles,renderReviewedPK} from '../elix-pk-reviewed.js';
const json=p=>JSON.parse(fs.readFileSync(new URL('../'+p,import.meta.url)));
const editorial=json('data/editorial.json'),pk=json('data/pk-reviewed.json');appendAllContentBatches(editorial,pk);
assert.deepEqual([editorial.drugs.length,pk.profiles.length],[175,104]);
const once=JSON.stringify(editorial);expandLifecycleSummaries(editorial);assert.equal(JSON.stringify(editorial),once);
for(const id of ['CHEMBL1082','CHEMBL777','CHEMBL1689063'])assert.ok(editorial.drugs.find(d=>d.chembl===id).references.some(r=>r.id.startsWith('lifecycle-')));
assert.equal(reviewedProfiles({id:'CHEMBL1082'},pk).length,2);assert.equal(reviewedProfiles({id:'CHEMBL777'},pk).length,1);
assert.equal(LIFECYCLE_BATCH.profiles.flatMap(p=>Object.values(p.metrics)).filter(m=>m.dataStatus==='not-reported').length,1);
for(const p of LIFECYCLE_BATCH.profiles){assert.equal(Object.keys(p.metrics).length,6);assert.doesNotMatch(renderReviewedPK(p,pk),/undefined|NaN|\[object Object\]/);assert.equal(p.metrics.excretion.values[0].timeWindowHours,6);}
// Binding chemistry is independent of whether the inhibited enzyme can recover.
assert.equal(inhibitorLifecycle('avibactam',2).covalent,true);
assert.equal(inhibitorLifecycle('avibactam',3).enzyme1Inhibited,false);
assert.equal(inhibitorLifecycle('avibactam',3).intactFree,true);
assert.equal(inhibitorLifecycle('avibactam',4).enzyme2Inhibited,true);
for(const step of [3,4]){const s=inhibitorLifecycle('classical',step);assert.equal(s.transformed,true);assert.equal(s.intactFree,false);assert.equal(s.enzyme2Inhibited,false);}
for(const pathway of ['avibactam','classical'])for(let step=0;step<5;step++)assert.doesNotMatch(lifecycleGraphic(pathway,step),/NaN|undefined/);
for(const bad of ['__proto__','missing'])assert.throws(()=>inhibitorLifecycle(bad,0),RangeError);
for(const bad of [-1,.5,5,NaN])assert.throws(()=>inhibitorLifecycle('avibactam',bad),RangeError);
assert.deepEqual(compareComponents('equalAmoxicillin'),{left:{amoxicillin:500,clavulanate:250},right:{amoxicillin:500,clavulanate:125},sameAmoxicillin:true,sameClavulanate:false});
assert.equal(compareComponents('unit').sameClavulanate,true);assert.equal(compareComponents('unit').sameAmoxicillin,false);
assert.ok(fs.readFileSync(new URL('../app.js',import.meta.url),'utf8').includes('ALPHA '+json('release.json').version));
console.log(JSON.stringify({passed:true,scope:'integrated data and model; not publication verification',reactionStates:10,compositionCases:2,profiles:2,fields:12,documentedFields:11,explicitGaps:1,expandedSummaries:3,previousProfilesPreserved:'separate baseline audit'}));
