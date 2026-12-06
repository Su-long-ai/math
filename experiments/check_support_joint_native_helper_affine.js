#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
let checked=0, null6=0, fits=0;
const p=5, mod=x=>(x%p+p)%p, R=[0,1,2,3,4];
let seed=13;
function row(n){return Array.from({length:n},()=>{seed=(1664525*seed+1013904223)>>>0;return seed%p;});}
function rank(A){
 A=A.map(r=>r.slice());let k=0;
 if(!A.length)return 0;
 for(let j=0;j<A[0].length&&k<A.length;j++){
  const l=A.findIndex((r,i)=>i>=k&&r[j]!==0);if(l<0)continue;
  [A[l],A[k]]=[A[k],A[l]];
  const inv=R.find(a=>mod(a*A[k][j])===1);A[k]=A[k].map(x=>mod(inv*x));
  for(let i=k+1;i<A.length;i++){const c=A[i][j];A[i]=A[i].map((v,h)=>mod(v-c*A[k][h]));} k++;
 }
 return k;
}
for(let d=0;d<=6;d++)for(let j=0;j<40;j++){
 let A=[];while(A.length<d){const v=row(8),B=A.concat([v]);if(rank(B)>A.length)A=B;}
 if(d===6&&j%4===0){ // Force a true product of 3-planes on both shores.
  for(let k=0;k<3;k++){A[k]=Array(8).fill(0);A[k][k]=1;A[k+3]=Array(8).fill(0);A[k+3][k+4]=1;}
 }
 const r0=rank(A.map(v=>v.slice(0,4))),r1=rank(A.map(v=>v.slice(4)));
 assert(r0+r1>=d);
 if(d<=5){if(Math.max(r0,r1)<=2)assert(d<=4);else assert(d-Math.max(r0,r1)<=2);}
 if(d===6 && Math.max(r0,r1)<=3){assert(r0===3&&r1===3);null6++;}
 else if(d===6)assert(d-Math.max(r0,r1)<=2);
 checked++;
 if(j===0){
  const M=new Map();
  function fill(i,v){if(i===d){const tag=v.slice(0,4).join('|');M.set(tag,(M.get(tag)??0)+1);return;}
   for(const c of R)fill(i+1,v.map((x,h)=>mod(x+c*A[i][h])));}
  fill(0,row(8)); assert(M.size===p**r0);
  assert([...M.values()].every(n=>n===p**(d-r0)));fits++;
 }
}
console.log('Affine rank cases: '+checked+'; genuinely enumerated full fibres: '+fits+'; native rank-(3,3) products: '+null6);
