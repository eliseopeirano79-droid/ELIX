import assert from 'node:assert/strict';
import fs from 'node:fs';
import {CEPH_CONTEXT_BATCH as b} from '../elix-ceph-context-batch.js';
import {CEPH_CASES,cephCards} from '../elix-cephalosporins-visuals.js';
import {appendAllContentBatches} from '../elix-batch-registry.js';
const text=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'),json=f=>JSON.parse(text(f));
const ed=json('data/editorial.json'),pk=json('data/pk-reviewed.json'),cat=json('data/catalog.json');appendAllContentBatches(ed,pk);
assert.deepEqual([cat.molecules.length,ed.drugs.length,pk.profiles.length],[4226,174,103]);
assert.deepEqual(b.drugs.map(d=>d.chembl),['CHEMBL1730','CHEMBL1652606']);
for(const d of b.drugs){assert.ok(cat.molecules.some(x=>x.id===d.chembl));assert.equal(ed.drugs.filter(x=>x.chembl===d.chembl).length,1);for(const r of d.references)assert.ok(b.sources.some(s=>s.id===r.id));}
const p=b.profiles[0];assert.deepEqual(p.applicableMoleculeIds,['CHEMBL1652606']);assert.equal(Object.keys(p.metrics).length,6);for(const m of Object.values(p.metrics)){assert.match(m.substance,/liberato/);assert.ok(m.context&&m.measurementType);assert.deepEqual(m.sourceIds,['context-zevtera-uk']);}
assert.equal(p.metrics.excretion.values[0].value,83);assert.match(p.metrics.excretion.detail,/89%/);assert.match(p.metrics.metabolites.summary,/inattivo/);
const c=CEPH_CASES.context;assert.equal(c.cards.length,2);assert.match(c.cards[0].path[2],/VAP esclusa/);assert.match(c.cards[1].note,/MSSA/);assert.notEqual(c.cards[0].source,c.cards[1].source);for(let n=0;n<3;n++)assert.equal((cephCards('context',n).match(/aria-current="step"/g)||[]).length,2);
const l=json('data/ceph-context-reading.json'),s=l.sources[0];assert.deepEqual(s.fullTextReadPages,[96,97,98,99,100]);assert.deepEqual(s.integratedPages,[96,99]);assert.deepEqual(s.imageOnlyTextReadPages,[100]);assert.deepEqual(s.readNotIntegratedPages,[97,98,100]);assert.equal(l.clinicalValidation,false);assert.equal(l.newReadPdfPages,5);
const news=json('data/news.json').items;assert.equal(news.length,16);const n=news.find(x=>x.id==='fda-2026-11-24-bezuclastinib-gist');assert.equal(n.date,'2026-11-24');assert.match(n.summary,/combinazione/);assert.match(n.result,/globale.*immatura/);assert.match(n.access,/non riesaminati/);
for(const f of ['elix-ceph-context-batch.js','data/ceph-context-reading.json','data/ceph-context-review.json']){assert.ok(text('sw.js').includes('./'+f));assert.doesNotMatch(text(f),/\/Users\/|D['’]Avolio|Serpe|Collino|sbobin/i);}
console.log('CEPH_CONTEXT_PASS: 2 existing identities gain summaries; 1 scoped PK context; UK and USA separated; 1 news item; 5 read pages, 2 integrated.');
