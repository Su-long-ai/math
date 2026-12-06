#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const records=[
 [0,190,[16,5,36,35],[[37,54,22,49],[49,27,58,46]],[46,27,58,49],[[32,20,65,63],[35,5,36,16]]],
 [4,10,[3,9,10,12],[[17,30,24,33],[69,64,54,45]],[45,54,64,69],[[17,12,15,6],[12,10,9,3]]]
];
let valuations=0, envelopes=0, realAlias=0;
for(const [k,t,E,EH,F,FH] of records){
 const q=[7,11],f=x=>x*x*x+k*x,sc=r=>f(r[0])-f(r[1])-f(r[2])+f(r[3]), T=E.concat(F);
 assert(t!==0 && t%5===0 && new Set(T).size===8);
 const helpers=EH.map((a,i)=>a.concat(FH[i]));
 for(let i=0;i<2;i++){
  assert(sc(EH[i])===t && sc(FH[i])===t);
  assert(T.every((x,h)=>(x-helpers[i][h])%q[i]===0));
 }
 for(let a=0;a<8;a++)for(let b=0;b<8;b++){
  const P=X=>(X[a]-helpers[0][a])*(X[b]-helpers[1][b]);
  assert(P(helpers[0])===0&&P(helpers[1])===0);
  assert(P(T)%77===0); valuations++;
  if(P(T)!==0)realAlias++;
 }
 // Products of all affine vanishing tests determined by the same two true raw references.
 const diff=helpers[1].map((x,j)=>x-helpers[0][j]);
 for(let a=0;a<8;a++)for(let b=a+1;b<8;b++){
  const L=X=>diff[a]*(X[b]-helpers[0][b])-diff[b]*(X[a]-helpers[0][a]);
  assert(L(helpers[0])===0&&L(helpers[1])===0&&L(T)%77===0);
  envelopes++;
 }
}
assert(realAlias>0); // Below the coefficient-height threshold these congruences need not lift.
console.log('Actual integer matched auxiliary polynomials: '+valuations+'; literal affine tests: '+envelopes+'; nonzero underheight aliases: '+realAlias);
