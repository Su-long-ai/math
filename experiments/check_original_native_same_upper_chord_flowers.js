'use strict';
// Original true scalar/native cycles: every integer below is an actual member of A.
const assert=require('node:assert/strict');
const A=Array.from({length:79},(_,i)=>i+10),p=83, P=x=>x*x*x;
const mod=(x,p)=>(x%p+p)%p, D=c=>P(c[0])-P(c[1]);
assert.equal(new Set(A.map(x=>mod(P(x),p))).size,A.length);
const chords=[], by=Array.from({length:p},()=>[]), byLag=new Map();
for(const x of A) for(const y of A) if(x!==y){const c=[x,y];chords.push(c);by[mod(D(c),p)].push(c);}
for(const block of by) for(const g of block) for(const h of block){const t=D(g)-D(h); if(!t || new Set([...g,...h]).size!==4)continue;
if(!byLag.has(t))byLag.set(t,[]);byLag.get(t).push([g,h]);}
const loops=[[[10,11],[12,11],[12,13],[10,13]],[[10,11],[14,11],[14,15],[10,15]]];
const heads=new Set(loops.flat(2)), used=new Set(heads), list=new Map(), levels=new Set(), lifts=new Set();
for(const [a,y] of [loops[0][0],...loops[0].slice(1),...loops[1].slice(1)]){
let found=false;const u=P(a)-P(y);
for(const other of by[mod(u,p)]){const t=u-D(other); if(!t||lifts.has(t/p)||other.some(x=>used.has(x)))continue;
for(const [l,r] of byLag.get(t)||[]){const tail=[...other,...l,...r],C=u-D(l);if(!C || levels.has(mod(C,p))||new Set(tail).size!==6||tail.some(x=>used.has(x))) continue;
// Late non-tautological curve after both actual upper chords: reject A+Z = a+b mod p.
if(!mod(l[0]+l[1]-a-other[0],p))continue;
const z={a,y,other,l,r,t,C};assert.equal(u-D(l),D(other)-D(r));assert.equal(mod(t,p),0);
list.set([a,y].join(','),z);tail.forEach(x=>used.add(x));levels.add(mod(C,p));lifts.add(t/p);found=true;break;}
if(found)break;}assert(found,'No fully private actual witness at '+[a,y]);}
for(const loop of loops){const chosen=loop.map(e=>list.get(e.join(','))); assert.notEqual(chosen.reduce((s,o,i)=>s+(-1)**i*D(o.other),0),0); assert.equal(chosen.reduce((s,o,i)=>s+(-1)**i*(P(o.a)-P(o.y)),0),0);assert.equal(mod(chosen.reduce((s,o,i)=>s+(-1)**i*D(o.other),0),p),0);}
assert.equal(used.size,6+7*6);assert.equal(levels.size,7);assert.equal(lifts.size,7);
console.log(JSON.stringify({actual_native_prime:p,roots:A.length,private_union:used.size,distinct_score_cells:[...levels],true_lag_quotients:[...lifts],actual_shared_seed:list.get('10,11'),two_cycles_single_prime:true}));