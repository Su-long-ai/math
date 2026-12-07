#!/usr/bin/env node
const assert = require("node:assert/strict");
const mod = (x,p) => ((x%p)+p)%p;
const add = (x,y,p) => x.map((a,i)=>mod(a+y[i],p));
const mul = (x,b,p) => x.map(a=>mod(a*b,p));
const mm=(x,y,p)=>[x[0]*y[0]+x[1]*y[2],x[0]*y[1]+x[1]*y[3],x[2]*y[0]+x[3]*y[2],x[2]*y[1]+x[3]*y[3]].map(a=>mod(a,p));
const mi=([a,b,c,d],p)=>[d,mod(-b,p),mod(-c,p),a];
const mv=([a,b,c,d],[x,y],p)=>[mod(a*x+b*y,p),mod(c*x+d*y,p)];
const id=[1,0,0,1], key=v=>v.join(",");
const vectors=(p,d)=>Array.from({length:p**d},(_,i)=>Array.from({length:d},(_,j)=>Math.floor(i/p**j)%p));
const SL=p=>vectors(p,4).filter(([a,b,c,d])=>mod(a*d-b*c,p)===1);
const W3=[1,1,0,1], K=[1,0,1,0,0,0], V=vectors(3,6);
const pairing=(v,w)=>mod([1,2,2].reduce((s,h,i)=>s+h*(v[2*i]*w[2*i+1]-v[2*i+1]*w[2*i]),0),3);
const span=(basis)=>vectors(3,basis.length).map(c=>basis.reduce((a,w,i)=>add(a,mul(w,c[i],3),3),[0,0,0,0,0,0]));
const choices=V.filter(v=>pairing(K,v)===0), spaces=new Map;
for(const v of choices)for(const w of choices){
  if(pairing(v,w)!==0) continue;
  const h=span([K,v,w]), keys=new Set(h.map(key));
  if(keys.size!==27 || h.some(x=>[0,1,2].filter(i=>x[2*i]!==0||x[2*i+1]!==0).length===1)) continue;
  const type=[...keys].sort().join(";");
  if(!spaces.has(type))spaces.set(type,[h,keys]);
}
let checked=0;
for(const [H,U] of spaces.values()){
  const stable=SL(3).filter(T=>H.every(v=>U.has(key([...mv(W3,v.slice(0,2),3),...mv(W3,v.slice(2,4),3),...mv(T,v.slice(4),3)]))));
  assert.deepEqual(stable,[id]); checked++;
}
assert.ok(checked>0);
const Ws=[0,5,1,5], S=[0,5,1,0], X=[1,1,0,1];
const sl6=SL(6);
const projectiveStab=(A,n)=>{
  const q=new Set;let a=id;for(let t=0;t<n;t++){q.add(key(a));q.add(key(mul(a,-1,6)));a=mm(a,A,6);}
  return q;
};
const stabs=[projectiveStab(Ws,3),projectiveStab(S,2),projectiveStab(X,6)];
const candidates=sl6.filter(A=>key(A.map(x=>x%3))===key(id)&&key(A.map(x=>x%2))!==key(id)&&key(mm(mm(A,A,6),A,6))===key(id));
assert.equal(candidates.length,2);
for(const A of candidates)for(const g of sl6){
 const G=key(mm(mi(g,6),mm(A,g,6),6));
 assert.ok(stabs.every(s=>!s.has(G)));
}
const mu=sl6.length/2;
assert.equal(mu,72);
assert.equal(1+mu*(1/6-1/6)/2,1);
console.log("PASS",checked,"polarized 3-primary planes;",candidates.length,"free deck lifts across",sl6.length,"signed coset conjugators each");
