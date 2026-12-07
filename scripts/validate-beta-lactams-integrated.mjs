import assert from 'node:assert/strict';
import fs from 'node:fs';
import {BETA_LACTAM_BATCH as batch} from '../elix-beta-lactam-batch.js';
import {wallState,WALL_SCENARIOS} from '../elix-beta-lactam-visuals.js';
import {appendAllContentBatches} from '../elix-batch-registry.js';
import {buildCatalogCoverage} from '../elix-coverage-audit.js';
import {ADDITIONAL_TARGETS} from '../elix-targets.js';
import {ELIX_CHAPTERS} from '../elix-content.js';
const read=f=>JSON.parse(fs.readFileSync(new URL('../'+f,import.meta.url)));
const catalog=read('data/catalog.json'),ed=read('data/editorial.json'),pk=read('data/pk-reviewed.json');appendAllContentBatches(ed,pk);
assert.equal(batch.drugs.length,3);assert.equal(batch.profiles.length,0);
for(const d of batch.drugs){
 assert.ok(catalog.molecules.some(m=>m.id===d.chembl));assert.equal(ed.drugs.filter(x=>x.chembl===d.chembl).length,1);
 assert.ok(d.mechanism&&d.clinical&&d.critical&&d.interactions&&d.learning.body);
 assert.deepEqual(d.targets,['PBP_BACTERIAL']);for(const r of d.references)assert.ok(batch.sources.some(s=>s.id===r.id));
}
assert.match(batch.drugs.find(d=>d.id==='meropenem').interactions,/valproato.*evitata/);
const report=buildCatalogCoverage({catalog,editorial:ed,pk,index:read('data/verified/index.json')});
assert.deepEqual([report.counts.records,report.counts.editorial,report.counts.profileContexts,report.counts.pkFields],[4226,174,103,618]);
assert.ok(ELIX_CHAPTERS.some(c=>c.id===ADDITIONAL_TARGETS.PBP_BACTERIAL.chapter));
for(const mode of Object.keys(WALL_SCENARIOS))for(let step=0;step<4;step++){
 const s=wallState(mode,step);assert.equal(s.crosslink,step===3&&mode!=='blockade');assert.equal(s.bound,mode==='blockade'&&step>=2);
 assert.equal(s.hydrolyzed,mode==='enzyme'&&step>=2);assert.ok(!(s.hydrolyzed&&s.bound));
}
const news=read('data/news.json');assert.equal(news.items.filter(n=>['ema-2026-11-baxdrostat','ema-2026-11-obinutuzumab-lupus','ema-2026-11-tirzepatide-contraception'].includes(n.id)&&n.reviewed==='2026-11-30').length,3);assert.equal(news.items.filter(n=>n.reviewed==='2026-10-20').length,4);
assert.equal(news.schedule.status,'integrated');assert.equal(news.schedule.automationId,'segui-lo-sviluppo-di-pharma');
assert.equal(new Set(news.items.map(n=>n.id)).size,news.items.length);assert.ok(news.items.some(n=>n.kind==='Sicurezza'));
const ledger=read('data/beta-lactams-integrated-reading.json');assert.equal(ledger.newBookPagesRead,0);assert.equal(ledger.newBookFiguresInspected,0);
const sw=fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8');for(const file of ['elix-beta-lactam-batch.js','elix-beta-lactam-visuals.js','elix-beta-lactam.css','data/beta-lactams-integrated-reading.json'])assert.ok(sw.includes(file));
console.log('INTEGRATED_BETA_LACTAMS_PASS',JSON.stringify({summaries:3,newIdentities:0,newProfiles:0,labScenarios:4,news:3,archive:4,counts:report.counts}));
