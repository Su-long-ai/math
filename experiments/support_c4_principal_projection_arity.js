#!/usr/bin/env node
'use strict';
const assert = require('node:assert/strict');
const actual = [
 [89, [2304,5625,-2401,-4096,-3840,-512,10770,10276,-1812,-1631,13305,13096], 82560763937n],
 [257,[131769,11664,-4096,-16,132033,23974,20880,19648,148665,99928,11808,3904],68719480832n],
];
const ids = Array.from({length:12},(_,i)=>i);
const blocks = [[0,2,4,5],[1,3,6,7],[0,3,8,9],[1,2,10,11]];
const flats = [[0,1,4,5,10,11],[0,1,6,7,8,9],
               [2,3,4,5,8,9],[2,3,6,7,10,11]];
function choose(a,k) {
 if (!k) return [[]];
 return a.flatMap((x,i)=>choose(a.slice(i+1),k-1).map(y=>[x,...y]));
}
const has=(a,b)=>b.every(i=>a.includes(i));
const count=(a,b)=>b.filter(x=>a.includes(x)).length;
function expected(S) {
 const score = +(blocks.some(B=>has(S,B)) || flats.some(B=>has(S,B)));
 const phase = +(S.length===6 && [[0,1],[2,3]].some(([a,b])=>
     count(S,blocks[a])===3 && count(S,blocks[b])===3));
 assert(score+phase<2);
 return [S.length-score,S.length-score-phase];
}
function trial(p, roots, T) {
 const mod=x=>((x%p)+p)%p;
 const inv=x=>{
   let z=mod(x),k=p-2, y=1;
   assert(z);
   while(k){if(k&1)y=mod(y*z);z=mod(z*z);k>>=1;}
   return y;
 };
 const dual=(x,i=-1)=>[mod(x),ids.map(j=>+(i===j))];
 const add=(a,b)=>[mod(a[0]+b[0]),a[1].map((x,i)=>mod(x+b[1][i]))];
 const sub=(a,b)=>[mod(a[0]-b[0]),a[1].map((x,i)=>mod(x-b[1][i]))];
 const mul=(a,b)=>[mod(a[0]*b[0]),a[1].map((x,i)=>mod(x*b[0]+a[0]*b[1][i]))];
 const div=(a,b)=>{let z=inv(b[0]);return mul(a,[z,b[1].map(x=>mod(-z*z*x))]);};
 const f=x=>mul(x,mul(x,x)), q=(x,y)=>add(add(mul(x,x),mul(x,y)),mul(y,y));
 const d=([x,y])=>sub(f(y),f(x));
 const phi=([x,y],[z,w])=>div(
   mul(sub(mul(sub(x,y),q(z,w)),mul(sub(z,w),q(x,y))),sub(f(z),f(x))),
   sub(mul(sub(z,x),q(w,y)),mul(sub(w,y),q(z,x))));
 const hol=(a,A,b,B)=>div(mul(phi(a,A),phi(b,B)),mul(phi(a,b),phi(A,B)));
 const [a,b,c,e]=roots.map(dual), C=blocks.map(([i,j])=>[dual(roots[i],i),dual(roots[j],j)]);
 const E=blocks.map(([,,i,j])=>[dual(roots[i],i),dual(roots[j],j)]);
 const exact=([i,j])=>BigInt(roots[j])**3n-BigInt(roots[i])**3n;
 const switched=blocks.map(([i,j,k,l])=>exact([k,l])-exact([i,j]));
 assert(switched.every(x=>x===T)&&T&&T%BigInt(p)===0n);
 assert(new Set(roots.map(mod)).size===12);
 assert(new Set(roots.map(x=>f(dual(x))[0])).size===12);
 const h=exact([0,1]), k=exact([2,3]);
 const scored=blocks.map((B)=>exact(B.slice(2)));
 const scores=[0n,h,scored[0],scored[2]];
 for(const [i,j,v] of [[0,1,h],[0,2,scored[0]],[0,3,scored[2]],
                        [1,2,scored[3]],[1,3,scored[1]],[2,3,k]])
    assert(v!==0n&&scores[j]-scores[i]===v);
 const rootScores=roots.map(a=>BigInt(a)**3n);
 for(const eps of [1n,-1n]) for(const v of scores) for(const q of rootScores) {
   const shift=v-eps*q;
   assert(scores.filter(x=>rootScores.includes(eps*(x-shift))).length<=2);
 }
 const g=E.map((ej,i)=>sub(d(ej),d(C[i])));
 const cp=hol(C[0],E[0],C[1],E[1]), cm=hol(C[2],E[2],C[3],E[3]);
 assert(g.every(x=>x[0]===0));
 assert.equal(cp[0],1);assert.equal(cm[0],1);
 const raw=g.map(x=>x[1]), phase=[cp[1],cm[1]], full=raw.concat(phase);
 const hrow=d([a,b])[1];
 const rank=mat=>{
  let rank=0, R=mat.map(row=>row.slice());
  for(let i=0;i<12&&rank<R.length;i++){
   let j=rank; while(j<R.length&&!R[j][i])j++;
   if(j===R.length)continue;
   [R[j],R[rank]]=[R[rank],R[j]];
   const u=inv(R[rank][i]);R[rank]=R[rank].map(x=>mod(x*u));
   for(j=rank+1;j<R.length;j++){
    const v=R[j][i];
    if(v)R[j]=R[j].map((x,k)=>mod(x-v*R[rank][k]));
   }
   rank++;
  }
  return rank;
 };
 assert.equal(rank(raw),4);assert.equal(rank(full),6);
 assert.equal(rank(full.concat([hrow])),7);
 const summary={}, exceptions=[], fixedH=[];
 for(let k=4;k<=6;k++){
  let hist={};
  for(let S of choose(ids,k)){
   const one=S.map(i=>dual(0,i)[1]);
   const a=rank(raw.concat(one))-4,b=rank(full.concat(one))-6;
   const [wantA,wantB]=expected(S);
   assert.equal(a,wantA);
   if(b!==wantB)exceptions.push([S,b,wantB]);
   const key=a+':'+b;hist[key]=(hist[key]||0)+1;
   if(k===4) {
    const c=rank(raw.concat([hrow],one))-5,d=rank(full.concat([hrow],one))-7;
    if(c!==d)fixedH.push([S,c,d]);
   }
  }
  summary[k]=hist;
 }
 assert.deepEqual(exceptions,p===89?[]:[[[2,4,6,8,9,10],5,6]]);
 assert.deepEqual(fixedH,p===89?[[[2,3,9,10],4,3]]:[]);
 return {p,summary,exceptions,fixedH};
}
for(const fixture of actual)console.log(JSON.stringify(trial(...fixture)));
