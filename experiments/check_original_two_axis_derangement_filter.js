// Proof diagnostics for the coset-normalized two-axis hole witness.
"use strict";
const check=(v,m)=>{if(!v)throw Error(m)};
function perm(a){return a.length?a.flatMap(x=>perm(a.filter(y=>y!==x)).map(q=>[x,...q])):[[]]}
let cosets=0, groupPermutations=0;
for(const [b,m] of [[2,3],[3,2],[2,4]]){
const S=perm([...Array(m).keys()]),B=perm([...Array(b).keys()]);
for(const pi of B){let num=0,der=0;function go(ls){if(ls.length===b){num++;
if(ls.every((s,i)=>pi[i]!==i||s.every((v,j)=>v!==j)))der++;return;}for(const s of S)go([...ls,s]);}go([]);check(der>0,"empty derangement coset");
check(Math.abs((num/der)*der/num-1)<1e-12,"wrong average");cosets++;groupPermutations+=num;}
}
let test=0;
for(const p of [11,17,23,31]){
const ps=new Set;for(let z=1;z<p;z++)ps.add(z*z%p);
const q=(h,z)=>{let b=(z-h+p)%p;return b&&!ps.has(b)?2:0};
let row=Array.from({length:p},(_,h)=>Array.from({length:p-1},(_,z)=>q(h,z+1)).reduce((a,b)=>a+b)/(p-1));
let col=Array.from({length:p-1},(_,z)=>Array.from({length:p},(_,h)=>q(h,z+1)).reduce((a,b)=>a+b)/p);
let av=row.reduce((a,b)=>a+b)/p;
let K=(h,z)=>q(h,z)-row[h]-col[z-1]+av;
for(let h=0;h<p;h++){let s=0;for(let z=1;z<p;z++){s+=K(h,z);if(z!==h&&ps.has((z-h+p)%p)){check(K(h,z)<-.7,"bad hit witness");test++;}}check(Math.abs(s)<1e-8,"row");}
for(let z=1;z<p;z++){let s=0;for(let h=0;h<p;h++)s+=K(h,z);check(Math.abs(s)<1e-8,"column");}
}
// Include a concrete warning: simple missing density need not certify a primitive mode.
for(let q=3;q<=8;q++){let S=Array.from({length:q},(_,h)=>Array.from({length:q},(_,z)=>Number(h===1)));
for(let h=0;h<q;h++)for(let z=0;z<q;z++){let K=S[h][z]-S[h].reduce((s,v)=>s+v,0)/q-S.reduce((s,r)=>s+r[z],0)/q+1/q;check(Math.abs(K)<1e-10,"univariate hole");}}
console.log(JSON.stringify({cosets,groupPermutations,positivePhysicalModelHits:test}));
