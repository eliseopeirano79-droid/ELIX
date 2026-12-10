import {beforeApoc3Catalog,beforeApoc3Registry} from './apoc3-baseline.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {selectNews, currentNewsIds} from '../elix-news-tools.js';
const read=p=>JSON.parse(fs.readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const catalog=read('data/catalog.json'), news=read('data/news.json'), review=read('data/oncology-news-review.json');
const stable=x=>JSON.stringify(x,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
const hash=x=>createHash('sha256').update(stable(x)).digest('hex');
assert.equal(catalog.molecules.length,4232);assert.equal(news.items.length,32);
assert.equal(hash(beforeApoc3Catalog(catalog).molecules.filter(x=>!review.newIdentities.includes(x.id)&&!['CHEMBL6168538','CHEMBL130880'].includes(x.id))),review.baselineCatalogSha256,'All original catalog records and their order remain unchanged');
for(const old of review.baselineNews)assert.equal(hash(news.items.find(x=>x.id===old.id)),old.sha256,'Preserve historical news content and dates');
assert.deepEqual([...currentNewsIds(news)],read('data/development-progress.json').newNews);for(const id of review.newNews)assert.ok(selectNews(news,{id}).length===1);
for(const id of review.newIdentities){
 const records=catalog.molecules.filter(m=>m.id===id);assert.equal(records.length,1);const m=records[0];assert.equal(m.parent,id);
 assert.ok(m.provenance.curatedAddition);assert.ok(m.evidenceContext.newsIds.length);
 for(const nid of m.evidenceContext.newsIds)assert.ok(news.items.some(n=>n.id===nid&&n.molecules.includes(m.name)));
 assert.deepEqual(review.deduplication.results.find(x=>x.id===id).matches,[]);
}
const rilve=catalog.molecules.find(m=>m.id==='CHEMBL5314706');assert.equal(rilve.formula,null);assert.equal(rilve.smiles,null);assert.match(rilve.evidenceContext.note,/sperimentale/);
assert.ok(!catalog.molecules.some(m=>m.id==='CHEMBL6068433'),'Do not count the pimicotinib salt as another new active ingredient');
const gire=selectNews(news,{query:'giredestrant'});assert.equal(gire.length,2);assert.ok(gire.some(n=>n.id.endsWith('adjuvant')));assert.ok(gire.some(n=>n.id.endsWith('everolimus')));
const ispy=news.items.find(n=>n.id==='jamaoncol-2026-4258');assert.match(ispy.result,/21 risposte.*105/);assert.match(ispy.result,/34\/47/);assert.match(ispy.result,/21 di questi 34/);assert.doesNotMatch(ispy.result,/79%|54%/);assert.match(ispy.limitations,/né equivalenza/);
assert.equal(review.readingCounts.journalFullArticles,0);assert.equal(review.readingCounts.newBookPages,0);assert.equal(review.independentClinicalReview,false);assert.equal(review.generalWeeklyReviewCompleted,false);
for(const id of review.newNews){const n=news.items.find(n=>n.id===id);assert.ok(n.access);assert.equal(n.theoryId,'fonti-regolazione-evidenza');for(const name of n.molecules)assert.ok(catalog.molecules.some(m=>m.name===name));}
assert.ok(fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8').includes('./data/oncology-news-review.json'));
console.log('ONCOLOGY_NEWS_PASS: 4 deduplicated parent identities, 8 linked news, 4226 original identities and 16 historical news preserved; no new monographs/PK/labs/chapters.');
