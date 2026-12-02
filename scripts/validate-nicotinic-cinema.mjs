import assert from 'node:assert/strict';
import {nicotinicState,NICOTINIC_STAGES} from '../elix-nicotinic-cinema.js';
assert.equal(NICOTINIC_STAGES.length,6);
for(let step=0;step<6;step++){
 const a=nicotinicState('ach',step),b=nicotinicState('block',step);
 assert.equal(b.open,false);assert.equal(b.flux,false);
 if(a.flux)assert.ok(a.open);
 if(step===5){assert.equal(a.bound,false);assert.equal(b.antagonistBound,true);assert.match(b.text,/pas un substrat|non è un substrato/);}
 if(step>=3&&step<=4)assert.ok(a.flux);
}
assert.match(nicotinicState('ach',2).text,/favorisce/);
assert.match(nicotinicState('ach',4).text,/se si raggiunge la soglia/);
assert.match(nicotinicState('block',4).text,/analgesia o perdita di coscienza/);
for(const p of ['__proto__','bad'])assert.throws(()=>nicotinicState(p,0),RangeError);
for(const n of [-1,6,.2,NaN])assert.throws(()=>nicotinicState('ach',n),RangeError);
console.log(JSON.stringify({passed:true,scope:'nicotinic model invariants',paths:2,states:12}));
