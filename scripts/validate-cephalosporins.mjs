import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {CEPH_CONTEXT_SOURCES} from '../elix-ceph-context-batch.js';
import {CEPHALOSPORINS_BATCH as batch,expandCeftriaxone} from '../elix-cephalosporins-batch.js';
import {CEPH_CASES,cephCards} from '../elix-cephalosporins-visuals.js';
import {appendAllContentBatches} from '../elix-batch-registry.js';
import {THEORY_CELL_WALL as c} from '../elix-theory-cell-wall.js';
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8'),json=f=>JSON.parse(read(f));
const ed=json('data/editorial.json'),pk=json('data/pk-reviewed.json'),cat=json('data/catalog.json');appendAllContentBatches(ed,pk);
assert.deepEqual([cat.molecules.length,ed.drugs.length,pk.profiles.length],[4226,174,101]);assert.equal(new Set(ed.drugs.map(d=>d.chembl)).size,174);
assert.deepEqual(batch.drugs.map(d=>d.chembl),['CHEMBL44354','CHEMBL186','CHEMBL501122']);assert.deepEqual(batch.profiles,[]);
for(const d of batch.drugs){assert.ok(cat.molecules.some(m=>m.id===d.chembl));assert.equal(ed.drugs.filter(m=>m.chembl===d.chembl).length,1);assert.deepEqual(d.targets,['PBP_BACTERIAL']);for(const id of d.references.map(r=>r.id))assert.ok(batch.sources.some(s=>s.id===id));}
const prodrug=batch.drugs[2];assert.match(prodrug.mechanism,/profarmaco libera ceftarolina/);assert.match(prodrug.clinical,/assenza di esperienza.*MRSA/);assert.match(prodrug.learning.body,/Pseudomonas aeruginosa non è sensibile/);assert.ok(prodrug.aliases.every(x=>/fosamil/i.test(x)));
assert.match(batch.drugs[1].mechanism,/non garantiscono protezione da ESBL/);
const before=JSON.stringify(ed);expandCeftriaxone(ed);assert.equal(JSON.stringify(ed),before,'Expansion must be idempotent');const cef=ed.drugs.find(d=>d.chembl==='CHEMBL161');assert.equal(cef.references.filter(r=>r.id==='ceph-ceftriaxone-uk').length,1);assert.match(cef.learning.body,/Pseudomonas.*resistenti/);
assert.equal(Object.keys(CEPH_CASES).length,4);for(const [key,scene] of Object.entries(CEPH_CASES))for(let step=0;step<3;step++){const html=cephCards(key,step);assert.equal((html.match(/aria-current="step"/g)||[]).length,2);assert.equal((html.match(/class="is-revealed"/g)||[]).length,2*(step+1));for(const d of scene.cards){assert.ok(ed.drugs.some(x=>x.chembl===d.id));assert.ok([...batch.sources,...CEPH_CONTEXT_SOURCES].some(x=>x.id===d.source));assert.ok(html.includes('#/molecule/'+d.id));}assert.doesNotMatch(html,/undefined|NaN/);}
const l=json('data/cephalosporins-reading.json');let full=0,integrated=0,newRead=0,completed=0,reused=0,visual=0;const seen=new Set();
for(const s of l.sources){assert.equal(s.allContentsRead,false);assert.equal(s.editorialReviewCompleted,true);assert.ok(s.integratedPages.every(p=>s.fullTextReadPages.includes(p)&&s.visuallyCheckedPages.includes(p)));assert.deepEqual(s.partialPages,[]);full+=s.fullTextReadPages.length;integrated+=s.integratedPages.length;newRead+=s.newlyReadTextPages.length;completed+=s.previousPartialPagesCompleted.length;reused+=s.reusedPreviouslyReadPages.length;visual+=s.newlyVisuallyCheckedPages.length;for(const p of s.fullTextReadPages){const k=s.sha256+':'+p;assert.ok(!seen.has(k));seen.add(k);}}
assert.deepEqual([full,integrated,newRead,completed,reused,visual],[13,10,11,1,1,12]);assert.equal(l.newReadPdfPages,newRead);assert.equal(l.fullTextCompletionsThisBatch,newRead+completed);assert.equal(l.newVisualInspections,visual);assert.equal(l.newlyIntegratedPdfPages,integrated);assert.equal(l.duplicateFigure.countedAsTwoOriginalFigures,false);assert.equal(l.fullCorpusRead,false);assert.equal(l.clinicalValidation,false);assert.ok(l.officialSources.every(s=>s.fullDocumentRead===false));
assert.deepEqual([c.sections.length,c.checks.length],[47,50]);assert.equal(c.readingManifest,'./data/inhibitor-lifecycle-reading.json');assert.equal(json('data/inhibitor-lifecycle-review.json').moduleSha256,createHash('sha256').update(read('elix-theory-cell-wall.js')).digest('hex'));
for(const f of ['elix-cephalosporins-batch.js','elix-cephalosporins-visuals.js','elix-cephalosporins.css','data/cephalosporins-reading.json','data/cephalosporins-review.json']){assert.ok(read('sw.js').includes('./'+f));assert.doesNotMatch(read(f),/\/Users\/|D['’]Avolio|Serpe|Collino|sbobin/i);}
console.log('CEPHALOSPORINS_PASS: 3 new summaries, 1 expanded, identity and PK counts preserved; three conceptual comparisons; 11 new pages plus 1 completed partial, 1 reused.');
