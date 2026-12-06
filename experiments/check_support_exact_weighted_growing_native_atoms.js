#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const A=[144,150,79,111,2,64,80,108], score=x=>x*x*x;
const w=(x,j)=>1+((x+3*j)%11), mods=[23,29,23*29];
let projection=0, recurrence=0, total=0;
for(let j=0;j<8;j++){
 const h=new Map, rows=[];
 for(const a of A)for(const b of A)for(const c of A)for(const d of A){
  const t=score(a)-score(b)-score(c)+score(d), v=w(a,j)*w(b,j)*w(c,j)*w(d,j);
  h.set(t,(h.get(t)??0)+v); rows.push({t,v,actual:[a,b,c,d]});total++;
 }
 const K=[...h.values()].reduce((s,v)=>s+v*v,0);
 assert(h.has(485576));
 for(const R of mods){
  let marked=0; const cells=new Map, pos=new Map;
  for(const row of rows){
   if(row.t%R)continue;
   const raw=row.actual.map(x=>x%R), scr=row.actual.map(x=>score(x)%R);
   assert((scr[0]-scr[1]-scr[2]+scr[3])%R===0);
   const m=row.t+'|'+raw.join(','), n=row.t+'|'+scr.join(',');
   cells.set(m,(cells.get(m)??0)+row.v); pos.set(n,(pos.get(n)??0)+row.v);
  }
  marked=[...h].reduce((s,[t,v])=>s+(t%R?0:v*v),0);
  assert(R*marked>=K);projection++;
  const norm=M=>[...M.values()].reduce((s,v)=>s+v*v,0);
  assert(norm(cells)<=norm(pos)&&norm(pos)<=marked);recurrence++;
 }
}
console.log('Actual weighted root records: '+total+'; positive native projector checks: '+projection+'; full cell-score ledger checks: '+recurrence);
console.log('This exact model is not a power-excess example or a simulation of the asymptotic masks.');
