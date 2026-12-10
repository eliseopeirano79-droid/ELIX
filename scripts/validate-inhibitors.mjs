import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {INHIBITORS_BATCH as batch} from '../elix-inhibitors-batch.js';
import {INHIBITOR_OBSTACLES,inhibitorState} from '../elix-inhibitors-visuals.js';
import {appendAllContentBatches} from '../elix-batch-registry.js';
import {THEORY_CELL_WALL as c} from '../elix-theory-cell-wall.js';
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8'),json=f=>JSON.parse(read(f));
const ed=json('data/editorial.json'),pk=json('data/pk-reviewed.json'),catalog=json('data/catalog.json');appendAllContentBatches(ed,pk);
assert.deepEqual([catalog.molecules.length,ed.drugs.length,pk.profiles.length],[4232,183,110]);
assert.deepEqual(batch.drugs.map(d=>d.chembl),['CHEMBL702','CHEMBL404','CHEMBL777']);assert.equal(batch.profiles.length,0);
for(const d of batch.drugs){assert.equal(ed.drugs.filter(x=>x.chembl===d.chembl).length,1);assert.ok(catalog.molecules.some(x=>x.id===d.chembl));for(const ref of d.references)assert.ok(batch.sources.some(s=>s.id===ref.id));assert.ok(d.learningLinks.some(x=>x.target==='PBP_BACTERIAL'));}
for(const d of batch.drugs.slice(1))assert.deepEqual(d.targets,[],'Inhibitors must not be presented as PBP ligands');
assert.match(batch.drugs[0].clinical,/associazione endovenosa/);assert.match(batch.drugs[2].clinical,/Non descrive clavulanato in monoterapia/);
assert.equal(Object.keys(INHIBITOR_OBSTACLES).length,4);
for(const obstacle of Object.keys(INHIBITOR_OBSTACLES))for(const enabled of [false,true]){
 const first=inhibitorState(obstacle,enabled,0),last=inhibitorState(obstacle,enabled,3);
 assert.equal(first.bound,false);assert.equal(first.hydrolyzed,false);assert.equal(first.enzymeBlocked,false);
 assert.equal(last.bound,obstacle==='susceptible'&&enabled);assert.equal(last.enzymeBlocked,last.bound);
 assert.equal(last.hydrolyzed,obstacle==='insensitive'||(obstacle==='susceptible'&&!enabled));
 if(obstacle==='target'||obstacle==='access')assert.equal(last.hydrolyzed,false,'Failed access or target recognition must not be drawn as hydrolysis');
}
assert.equal(c.sections.length,47);assert.equal(c.checks.length,50);assert.equal(c.wordCount,c.sections.map(s=>s.text).join(' ').split(/\s+/).length);
for(const section of c.sections)for(const id of section.refs)assert.ok(c.references.some(r=>r.id===id));
const ledger=json('data/inhibitors-reading.json');let full=0,visual=0,integrated=0;
for(const s of ledger.sources){full+=s.fullTextReadPages.length;visual+=s.visuallyCheckedPages.length;integrated+=s.integratedPages.length;assert.equal(s.allContentsRead,false);assert.ok(s.integratedPages.every(p=>s.fullTextReadPages.includes(p)));assert.ok(s.fullTextReadPages.every(p=>!s.partialPages.includes(p)));}
assert.deepEqual([full,visual,integrated],[6,7,3]);assert.equal(ledger.fullCorpusRead,false);assert.equal(ledger.clinicalValidation,false);
assert.deepEqual(ledger.sources.find(s=>s.id==='FII-B').partialPages,[38]);
assert.equal(json('data/inhibitor-lifecycle-review.json').moduleSha256,createHash('sha256').update(read('elix-theory-cell-wall.js')).digest('hex'));
assert.equal(json('data/news.json').items.length,33);
for(const f of ['elix-inhibitors-batch.js','elix-inhibitors-visuals.js','elix-inhibitors.css','data/inhibitors-reading.json','data/inhibitors-review.json'])assert.ok(read('sw.js').includes('./'+f));
console.log('INHIBITORS_PASS: 3 summaries on existing identities; 8 causal comparisons; no inhibitor classified as a PBP ligand; limited source coverage.');
