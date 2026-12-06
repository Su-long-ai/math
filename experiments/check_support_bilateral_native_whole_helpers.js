#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const f=(x,k)=>x**3+k*x;
const score=(r,k)=>f(r[0],k)-f(r[1],k)-f(r[2],k)+f(r[3],k);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const dg=(a,b)=>a.reduce((g,x,i)=>gcd(g,x-b[i]),0);
const eq=(a,b)=>a.every((v,j)=>v===b[j]);
const sig=(a,q)=>a.map(v=>((v%q)+q)%q);
const share=(a,b)=>new Set(a.concat(b)).size<8;
const wt=r=>r.reduce((a,x)=>a*(1+(x%9)/9),1);
function entropy(M) {
  const z=[...M.values()].reduce((s,v)=>s+v,0);
  return [...M.values()].reduce((s,v)=>s-v/z*Math.log(v/z),0);
}
let paired=0, words=0, checked=0, spectral=0;
for(const [k,t,root,helper,other,oh] of [
 [0,190,[16,5,36,35],[[37,54,22,49],[49,27,58,46]],[46,27,58,49],[[32,20,65,63],[35,5,36,16]]],
 [4,10,[3,9,10,12],[[17,30,24,33],[69,64,54,45]],[45,54,64,69],[[17,12,15,6],[12,10,9,3]]]
]) {
 const max=69,p=5, bank=[7,11,13], mm=bank.reduce((a,b)=>a*b);
 assert(t%p===0 && t!==0 && mm>max);
 assert(!share(root,other));
 const F=Array.from({length:max-1},(_,i)=>i+2), m=new Map;
 for(const x of F)for(const y of F){
   const d=f(x,k)-f(y,k);
   if(!m.has(d))m.set(d,[]);
   m.get(d).push([x,y]);
 }
 const R=[];
 for(const [s,A]of m)for(const [x,y]of A)for(const [v,u]of m.get(t-s)??[]){
  const e=[x,y,u,v];
  if(new Set(e).size===4)R.push(e);
 }
 assert(R.some(e=>eq(root,e)) && R.some(e=>eq(other,e)));
 const W=R.reduce((s,e)=>s+wt(e),0);
 const write=(E)=>bank.map(q=>R.findIndex(H=>eq(sig(E,q),sig(H,q)))).join('|'); // full test dictionary, not the small sampled lists
 for (const [e,H]of [[root,helper],[other,oh]]){
  let name=0;
  for(let j=0;j<H.length;j++){
   const q=bank[j], h=H[j];
   assert(score(h,k)===t && !share(e,h) && eq(sig(e,q),sig(h,q)));
   const g=dg(e,h), v=e.map((x,i)=>(x-h[i])/g), a=[v[1],-v[0],v[3],-v[2]];
   assert(g%q===0 && v.every(Number.isInteger) && a.every(Boolean));
   assert(v.reduce((s,x,i)=>s+x*a[i],0)===0);
   assert(R.some(v=>eq(v,h))); name++;
  }
  assert(name===2 && !eq(H[0],H[1]));
 }
 const book=new Map, probe=new Map;
 let pairMass=0, normErr=0;
 for(const E of R){
  const pE=wt(E)/W;
  assert(!book.has(write(E)));
  book.set(write(E),pE);
  probe.set(E.join(','),pE);
  for(const F of R){
   pairMass+=wt(E)*wt(F);
   paired++;
   if(!E.some((x,j)=>x===F[j])){
    const g=dg(E,F),u=E.map((x,j)=>(x-F[j])/g),a=[u[1],-u[0],u[3],-u[2]];
    assert(a.every(Boolean) && a.reduce((s,x,j)=>s+x*(E[j]-F[j]),0)===0);
    if (bank.every(q=>eq(sig(E,q),sig(F,q)))) throw Error('overheight raw CRT alias');
    checked++;
   }
  }
 }
 for(let i=0;i<4;i++){
  const histogram=new Map;
  for(const E of R)histogram.set(E[i],(histogram.get(E[i])??0)+wt(E));
  const identity=R.reduce((s,E)=>s+wt(E)*histogram.get(E[i]),0);
  const sq=[...histogram.values()].reduce((s,v)=>s+v*v,0);
  normErr+=Math.abs(identity-sq); spectral++;
 }
 assert(normErr<1e-7 && Math.abs(pairMass-W*W)<1e-7);
 assert(Math.abs(entropy(book)-entropy(probe))<1e-9);
 words+=book.size;
}
console.log('same native nonzero p|t pure/nonpure levels: 2; weighted role diagonal checks: '+spectral);
console.log('true ordered row pairs: '+paired+'; all-coordinate nonalias normals: '+checked+'; injective CRT words: '+words);
for(const k of [0,4,-5])for(const a of [-3,-2,-1,1,2,3])for(const b of [-3,-2,-1,1,2,3]){
 if(gcd(a,b)!==1)continue;
 for(let d=-4;d<=4;d++)if(d)for(let X=-2;X<=2;X++)for(let Y=-2;Y<=2;Y++){
  const xp=X-b*d,yp=Y+a*d, W=f(X,k)+f(Y,k)-f(xp,k)-f(yp,k), U=X+xp,V=Y+yp;
  assert(4*W===d*(3*b*U*U-3*a*V*V+(b**3-a**3)*d*d+4*k*(b-a)));
 }
}
console.log('Finite identity only; the covering probability and weighted tail bounds are separate proofs.');
