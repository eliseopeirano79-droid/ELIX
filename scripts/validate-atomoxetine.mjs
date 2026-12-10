import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {ATOMOXETINE_MODES,atomoxetineState} from '../elix-atomoxetine.js';
import {ATOMOXETINE_BATCH as batch} from '../elix-atomoxetine-batch.js';
import {appendAllContentBatches} from '../elix-batch-registry.js';
import {reviewedProfiles,renderReviewedPK} from '../elix-pk-reviewed.js';
import {ELIX_CHAPTERS} from '../elix-content.js';
import {THEORY_PHARMACOGENOMICS as pgx} from '../elix-theory-pharmacogenomics.js';
import {THEORY_BIOEQUIVALENCE as formulation} from '../elix-theory-bioequivalence.js';
import {ADDITIONAL_TARGETS} from '../elix-targets.js';
import {currentNewsIds} from '../elix-news-tools.js';
const text=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'),read=f=>JSON.parse(text(f));
const stable=x=>JSON.stringify(x,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
const hash=s=>createHash('sha256').update(s).digest('hex');
const r=read('data/atomoxetine-net-review.json'),l=read('data/atomoxetine-net-reading.json'),n=read('data/news.json'),cat=read('data/catalog.json');
assert.equal(read('data/cholinergic-evidence-review.json').baselineCatalogFileSha256,r.baselineCatalogFileSha256,'Atomoxetine baseline unchanged; later catalog addition is checked by the cholinergic preservation test');
assert.equal(cat.molecules.length,4232);assert.equal(cat.molecules.find(m=>m.id==='CHEMBL1702').parent,'CHEMBL641');
const ed=read('data/editorial.json'),pk=read('data/pk-reviewed.json');appendAllContentBatches(ed,pk);
assert.equal(ed.drugs.length,183);assert.equal(pk.profiles.length,110);
assert.equal(ed.drugs.filter(d=>['CHEMBL641','CHEMBL1702'].includes(d.chembl)).length,1);
assert.deepEqual(batch.drugs[0].targets,['SLC6A2']);assert.match(batch.drugs[0].clinical,/NICE.*britannica/);
assert.equal(batch.profiles.length,2);
for(const id of ['CHEMBL641','CHEMBL1702'])assert.equal(reviewedProfiles(cat.molecules.find(m=>m.id===id),pk).length,2);
for(const p of batch.profiles){
 assert.deepEqual(p.applicableMoleculeIds,['CHEMBL641','CHEMBL1702']);assert.equal(Object.keys(p.metrics).length,6);
 assert.match(p.formulation,/Capsule/);assert.match(p.scopeNote,/tabella 9/);
 assert.equal((renderReviewedPK(p,pk).match(/data-pk-metric=/g)||[]).length,6);
 for(const m of Object.values(p.metrics)){assert.ok(m.summary&&m.detail&&m.context&&m.substance&&m.measurementType);for(const id of m.sourceIds)assert.ok(batch.sources.some(s=>s.id===id));}
 assert.match(p.metrics.excretion.substance,/Metabolita/);assert.match(p.metrics.excretion.detail,/meno del 3%/);
}
const [other,poor]=batch.profiles;
assert.match(other.population,/ultrarapidi, normali e intermedi/);assert.match(poor.population,/poor metabolizer/);
assert.deepEqual(batch.profiles.map(p=>p.metrics.halfLife.values[0].value),[5.2,21.6]);
assert.deepEqual(batch.profiles.map(p=>p.metrics.bioavailability.values[0].value),[63,94]);
assert.match(other.metrics.metabolites.detail,/circolante molto più bassa.*1%/);assert.match(poor.metrics.metabolites.detail,/0,1%/);
for(const mode of Object.keys(ATOMOXETINE_MODES))for(let step=0;step<4;step++){
 const s=atomoxetineState(mode,step);assert.equal(s.drug,mode!=='baseline');assert.equal(s.blocked,mode!=='baseline'&&step>=1);
 assert.equal(s.metabolismShown,mode!=='baseline'&&step>=2);assert.equal(s.reduced,['poor','inhibited'].includes(mode));
 if(mode==='inhibited')assert.match(s.enzyme,/DNA invariato/);
}
for(const step of [-1,4,0.5,NaN,null,'2'])assert.throws(()=>atomoxetineState('other',step),RangeError);
assert.throws(()=>atomoxetineState('typo',2),RangeError);
assert.match(atomoxetineState('baseline',3).explanation,/non un modello dell’ADHD/);
assert.match(atomoxetineState('inhibited',3).explanation,/Non assegniamo automaticamente/);
assert.equal(hash(stable(Object.fromEntries(Object.entries(ADDITIONAL_TARGETS).filter(([id])=>!['SLC6A2','GABAB','APOC3_MRNA','CD3_TCELL'].includes(id))))),r.baselineTargetsSha256,'Prior targets unchanged');
assert.match(ADDITIONAL_TARGETS.SLC6A2.kind,/non recettore/);
for(const [old,added] of [[pgx,4],[formulation,2]]){
 const c=ELIX_CHAPTERS.find(c=>c.id===old.id);assert.deepEqual(c.sections.slice(0,old.sections.length),old.sections);
 assert.equal(c.sections.length,old.sections.length+added);assert.deepEqual(c.references.slice(0,old.references.length),old.references);
 assert.equal(new Set(c.sections.map(s=>s.id)).size,c.sections.length);assert.equal(new Set(c.references.map(s=>s.id)).size,c.references.length);
 assert.equal(c.wordCount,c.sections.map(s=>s.text).join(' ').split(/\s+/).length);
 for(const s of c.sections)for(const id of s.refs)assert.ok(c.references.some(r=>r.id===id));
 assert.ok(c.drugs.includes('atomoxetina'));assert.ok(c.targets.includes('SLC6A2'));
}
assert.equal(n.items.length,33);assert.equal(r.baselineNews.length,26);
for(const old of r.baselineNews)assert.equal(hash(stable(n.items.find(x=>x.id===old.id))),old.sha256,'Historical news unchanged');
for(const id of r.newNews)assert.ok(n.items.some(x=>x.id===id));
const arayhu=n.items.find(x=>x.id===r.newNews[0]),novo=n.items.find(x=>x.id===r.newNews[1]);
assert.equal(arayhu.eventDate,'2026-12-04');assert.match(stable(arayhu),/221259/);assert.match(stable(novo),/035563131/);assert.match(stable(novo),/2026-12-31/);
assert.equal(n.lastFullReview,'2026-12-01');assert.equal(r.generalWeeklyReviewCompleted,false);
assert.equal(l.readingCounts.labelSelectedFullTextPages,17);assert.equal(l.sources[0].fullTextReadPdfPages.length,17);assert.equal(l.readingCounts.newBookPages,0);assert.equal(l.readingCounts.newCoursePages,0);assert.equal(l.fullCorpusRead,false);assert.equal(l.independentClinicalReview,false);
for(const f of ['elix-atomoxetine.js','elix-atomoxetine.css','elix-atomoxetine-batch.js','elix-theory-atomoxetine.js','data/atomoxetine-net-reading.json','data/atomoxetine-net-review.json'])assert.ok(text('sw.js').includes('./'+f));
console.log('ATOMOXETINE_PASS:16 states,0 identities,1 summary,2 contextual PK profiles,1 transporter/lab,2 chapters/6 sections,2 news; previous catalog,targets,sections and26 news preserved.');
