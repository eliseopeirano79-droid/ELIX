import {beforeApoc3Catalog,beforeApoc3Registry} from './apoc3-baseline.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {RAS_MODES,rasState} from '../elix-ras.js';
import {RAS_BATCH} from '../elix-ras-batch.js';
import {appendAllContentBatches} from '../elix-batch-registry.js';
import {ELIX_CHAPTERS} from '../elix-content.js';
import {THEORY_RTK} from '../elix-theory-rtk.js';
import {ADDITIONAL_TARGETS} from '../elix-targets.js';
import {currentNewsIds,relatedNews} from '../elix-news-tools.js';
const text=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'),read=f=>JSON.parse(text(f));
const stable=x=>JSON.stringify(x,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
const hash=x=>createHash('sha256').update(stable(x)).digest('hex');
const c=read('data/catalog.json'),n=read('data/news.json'),r=read('data/ras-access-review.json'),l=read('data/ras-access-reading.json');
assert.equal(c.molecules.length,4232);assert.equal(n.items.length,33);
assert.deepEqual([n.lastReviewed,n.windowStart,n.windowEnd,n.lastFullReview],['2026-12-10','2026-12-02','2026-12-08','2026-12-01']);assert.equal(n.currentReview.addedAt,n.lastReviewed);assert.equal(n.screened.filter(x=>x.outcome.startsWith('9 dicembre:')).length,3);
assert.equal(hash(beforeApoc3Catalog(c).molecules.filter(x=>!['CHEMBL6168538','CHEMBL130880'].includes(x.id))),r.baselineCatalogSha256,'All4230 original records and order preserved');
assert.equal(r.baselineNews.length,24);for(const old of r.baselineNews)assert.equal(hash(n.items.find(x=>x.id===old.id)),old.sha256);
assert.deepEqual(r.deduplication.matches,[]);const m=c.molecules.filter(x=>x.id==='CHEMBL6168538');assert.equal(m.length,1);assert.equal(m[0].inchiKey,l.identity.sameInchiKey);assert.equal(m[0].parent,m[0].id);assert.ok(m[0].aliases.includes('RMC-6236'));assert.equal(m[0].firstApproval,null);
const ed=read('data/editorial.json'),pk=read('data/pk-reviewed.json');appendAllContentBatches(ed,pk);const snapshot=stable({ed,pk});assert.throws(()=>appendAllContentBatches(ed,pk),/duplicata/);assert.equal(stable({ed,pk}),snapshot,'Duplicate integration rejected without changing data');assert.equal(ed.drugs.length,183);assert.equal(pk.profiles.length,110);
assert.equal(ed.drugs.filter(d=>d.chembl===m[0].id).length,1);const profile=RAS_BATCH.profiles[0];assert.deepEqual(profile.applicableMoleculeIds,[m[0].id]);assert.equal(Object.keys(profile.metrics).length,6);assert.equal(profile.metrics.halfLife.values[0].value,9.73);assert.match(profile.metrics.halfLife.detail,/Deviazione standard/);assert.equal(profile.metrics.bioavailability.dataStatus,'not-reported');assert.deepEqual(profile.metrics.bioavailability.values,[]);assert.match(profile.metrics.excretion.detail,/51%/);
for(const mode of Object.keys(RAS_MODES))for(let step=0;step<4;step++){
 const s=rasState(mode,step);assert.equal(s.nucleotide,step?'GTP':'GDP');assert.equal(s.complex,mode==='daraxonrasib'&&step>=2);assert.equal(s.signal,mode==='baseline'&&step===3);assert.ok(!(s.signal&&s.complex));
}
for(const step of [-1,4,0.5,NaN,null,'2'])assert.throws(()=>rasState('baseline',step),RangeError);assert.throws(()=>rasState('typo',2),RangeError);
assert.equal(hash(Object.fromEntries(Object.entries(ADDITIONAL_TARGETS).filter(([id])=>!['RAS_ON','SLC6A2','GABAB','APOC3_MRNA','CD3_TCELL'].includes(id)))),r.baselineTargetsSha256);
assert.match(ADDITIONAL_TARGETS.RAS_ON.kind,/GTPasi/);assert.match(ADDITIONAL_TARGETS.RAS_ON.insight,/non è un recettore/);
const rtk=ELIX_CHAPTERS.find(c=>c.id==='tirosinchinasi'),access=ELIX_CHAPTERS.find(c=>c.id==='fonti-regolazione-evidenza');assert.deepEqual(rtk.sections.slice(0,21),THEORY_RTK.sections);assert.equal(rtk.sections.length,25);assert.equal(access.sections.length,11);assert.equal(rtk.sections.filter(s=>s.rasLab).length,1);
for(const chapter of [rtk,access]){assert.equal(chapter.wordCount,chapter.sections.map(s=>s.text).join(' ').split(/\s+/).length);assert.equal(new Set(chapter.sections.map(s=>s.id)).size,chapter.sections.length);for(const s of chapter.sections)for(const id of s.refs)assert.ok(chapter.references.some(r=>r.id===id));}
assert.match(access.sections.find(s=>s.id==='accesso').text,/al 5 dicembre/);assert.match(access.sections.find(s=>s.id==='accesso-criteri').text,/Non è corretto.*G12C/);
for(const id of r.newNews)assert.ok(n.items.some(x=>x.id===id));assert.ok(relatedNews(n,'aifa-2026-11-26-daraxonrasib-accesso').some(x=>x.item.id===r.newNews[0]));assert.equal(n.items.find(x=>x.id===r.newNews[0]).date,'2026-12-04');assert.match(n.items.find(x=>x.id===r.newNews[1]).summary,/luglio 2027/);
assert.equal(l.readingCounts.newBookPages,0);assert.equal(l.readingCounts.rcpFullTextPagesInSelectedInterval,13);assert.equal(l.fullCorpusRead,false);assert.equal(r.generalWeeklyReviewCompleted,false);assert.equal(r.independentClinicalReview,false);
for(const f of ['elix-ras.js','elix-ras.css','elix-ras-batch.js','elix-theory-ras.js','data/ras-access-reading.json','data/ras-access-review.json'])assert.ok(text('sw.js').includes('./'+f));
console.log('RAS_ACCESS_PASS:8 states,1 identity/summary/PK/target/lab,2 chapters expanded,2 news;4230 identities and24 historical news preserved.');
