import {beforeApoc3Catalog,beforeApoc3Registry} from './apoc3-baseline.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {CHOLINERGIC_MODES,cholinergicState} from '../elix-cholinergic.js';
import {IPIDACRINE_BATCH as batch} from '../elix-ipidacrine-batch.js';
import {appendAllContentBatches} from '../elix-batch-registry.js';
import {ELIX_CHAPTERS} from '../elix-content.js';
import {currentNewsIds} from '../elix-news-tools.js';
const text=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'),read=f=>JSON.parse(text(f));
const stable=x=>JSON.stringify(x,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
const hash=x=>createHash('sha256').update(stable(x)).digest('hex');
const r=read('data/cholinergic-evidence-review.json'),l=read('data/cholinergic-evidence-reading.json'),n=read('data/news.json'),cat=read('data/catalog.json');
assert.equal(cat.molecules.length,4232);assert.equal(n.items.length,32);
const previous=structuredClone(cat);previous.molecules=previous.molecules.filter(x=>x.id!=='CHEMBL130880');previous.meta.curatedAdditions=previous.meta.curatedAdditions.filter(x=>x.id!=='CHEMBL130880');
assert.equal(hash(beforeApoc3Catalog(previous)),r.baselineCatalogSha256,'All4231 preceding identities, their order and metadata preserved');
const added=cat.molecules.filter(m=>m.id==='CHEMBL130880');assert.equal(added.length,1);assert.equal(added[0].inchiKey,'YLUSMKAJIQOXPV-UHFFFAOYSA-N');assert.equal(added[0].parent,added[0].id);assert.equal(added[0].firstApproval,null);assert.equal(added[0].provenance.maxPhaseReported,'2.0');assert.ok(added[0].aliases.includes('Ipidacrina'));assert.deepEqual(r.deduplication.matches,[]);
const ed=read('data/editorial.json'),pk=read('data/pk-reviewed.json');appendAllContentBatches(ed,pk);assert.equal(ed.drugs.length,182);assert.equal(pk.profiles.length,109);assert.equal(ed.drugs.filter(d=>d.chembl==='CHEMBL130880').length,1);assert.equal(batch.profiles.length,0);assert.deepEqual(batch.drugs[0].targets,['ACHE','KV_PRESYNAPTIC']);assert.match(batch.drugs[0].review,/PK completa ancora/);
for(const mode of Object.keys(CHOLINERGIC_MODES))for(let step=0;step<5;step++){
 const s=cholinergicState(mode,step);assert.equal(s.kv,['amifampridine','ipidacrine'].includes(mode)&&step>=1);assert.equal(s.ache,['pyridostigmine','ipidacrine'].includes(mode)&&step>=2);assert.equal(s.receptor,step>=3);assert.equal(s.evidence,step===4);
}
for(const step of [-1,5,0.5,NaN,null,'2'])assert.throws(()=>cholinergicState('ipidacrine',step),RangeError);assert.throws(()=>cholinergicState('typo',2),RangeError);
assert.match(cholinergicState('ipidacrine',4).explanation,/non dimostra superiorità/);assert.match(cholinergicState('baseline',4).explanation,/non è un gruppo placebo/);
const c=ELIX_CHAPTERS.find(c=>c.id==='parasimpatico-e-colinergici');assert.equal(c.format,'extended');assert.equal(c.sections.length,20);assert.equal(hash(c.sections.slice(0,r.baselineChapterSections)),r.baselineChapterSectionsSha256);assert.equal(c.sections.filter(s=>s.cholinergicLab).length,1);assert.equal(c.wordCount,c.sections.map(s=>s.text).join(' ').split(/\s+/).length);assert.ok(c.wordCount>2000);for(const s of c.sections)for(const id of s.refs||[])assert.ok(c.references.some(r=>r.id===id));assert.equal(ELIX_CHAPTERS.filter(c=>c.format==='extended').length,50);
for(const old of r.baselineNews)assert.equal(hash(n.items.find(x=>x.id===old.id)),old.sha256,'Historical news unchanged');assert.equal(r.baselineNews.length,28);assert.deepEqual([...currentNewsIds(n)],read('data/development-progress.json').newNews);const news=n.items.find(x=>x.id===r.newNews[0]);assert.equal(news.date,'2026-12-04');assert.equal(news.eventDate,'2026-11-20');assert.equal(news.theoryId,c.id);assert.equal(n.lastFullReview,'2026-12-01');
assert.equal(l.fullCorpusRead,false);assert.equal(l.independentClinicalReview,false);assert.equal(l.readingCounts.newBookPages,0);assert.equal(l.readingCounts.newCoursePages,0);assert.equal(l.readingCounts.newClinicalTrialFullTexts,0);assert.deepEqual(l.sources.find(s=>s.id==='ipi-ema-report').notReadPdfPages,Array.from({length:11},(_,i)=>i+11));assert.equal(l.sources.find(s=>s.id==='ipi-ec-annexes').fullTextReadPdfPages.length,18);
for(const f of ['elix-cholinergic.js','elix-cholinergic.css','elix-ipidacrine-batch.js','elix-theory-ipidacrine.js','data/cholinergic-evidence-reading.json','data/cholinergic-evidence-review.json'])assert.ok(text('sw.js').includes('./'+f));
console.log('CHOLINERGIC_PASS:20 states;1 identity/summary/lab,1 chapter/7sections,1 news,0PK/targets;4231 preceding identities,13 sections and28 news preserved.');
