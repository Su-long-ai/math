#!/usr/bin/env node
const assert=require('node:assert/strict');
const mod=(a,q)=>((a%q)+q)%q, r=Q=>Array.from({length:Q},(_,x)=>x), gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const add=([a,b],[c,d])=>[a+c,b+d],mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],con=([a,b])=>[a,-b],n2=([a,b])=>a*a+b*b;
let tests=0,live=0,ambiguous=0,signDiff=0,labels=0;
for(const Q of [35,55])for(const kappa of [0,1]){
 const rr=r(Q),inv=[], ep=rr.map(t=>[Math.cos(2*Math.PI*t/Q),Math.sin(2*Math.PI*t/Q)]);
 for(const d of rr)if(gcd(d,Q)===1) inv[d]=rr.find(e=>mod(e*d,Q)===1);
 const f=x=>mod(x**3+kappa*x,Q);
 const indices=[0,1,2,3,5,8,12,18,25,29].map((x,i)=>mod(x+2*i*i,Q));
 const A=[...new Set(indices)];
 const sum=A.reduce((s,x)=>s+1+(x%7)**2,0), w=x=>[1/Math.sqrt(sum),(x%7)/Math.sqrt(sum)];
 const H=new Map();
 for(const x of A) for(const y of A){
  const t=mod(f(x)-f(y),Q),d=mod(x-y,Q),z=mul(w(x),con(w(y)));
  if(!H.has(t))H.set(t,new Map()); const R=H.get(t);
  R.set(d,add(R.get(d)||[0,0],z));
  if(t%5===0&&d%5!==0)ambiguous++;
 }
 const B=new Map();
 for(const x of A)for(const y of A)for(const X of A)for(const Y of A){
   const C=mod(f(x)-f(y)-f(X)+f(Y),Q),G=mod(f(x)-f(y),Q),key=C*Q+G;
   if(!B.has(key))B.set(key,[]);
   B.get(key).push([x,y,X,Y,mul(mul(w(x),con(w(y))),mul(con(w(X)),w(Y)))]);
 }
 for(const xi of [2,10,14,0]){
  const c=mod(xi*inv[2],Q);
  let direct=[0,0], dual=[0,0];
  for(const rows of B.values())for(const E of rows)for(const F of rows){
   const [x,y,X,Y,t1]=E,[u,v,U,V,t2]=F, a=mod(x-u,Q),b=mod(y-v,Q),d=mod(X-U,Q),e=mod(Y-V,Q);
   const l=mod(a-d,Q),m=mod(b-e,Q);
   if(inv[l]===undefined||inv[m]===undefined)continue;
   const G=mod(f(x)-f(u),Q),J=mod(f(X)-f(U),Q);
   assert.equal(G,mod(f(y)-f(v),Q));assert.equal(J,mod(f(Y)-f(V),Q));
   const phase=mod(c*(G-J)*((a+d)*inv[l]+(b+e)*inv[m]),Q);
   direct=add(direct,mul(mul(t1,con(t2)),ep[phase]));live++;
  }
  for(const [z,h] of H)for(const [Z,j] of H){
   let plus=[0,0],minus=[0,0];
   for(const [d,a] of h)for(const [D,b] of j){
    const l=mod(d-D,Q);if(inv[l]===undefined)continue;
    const phase=mod(c*(z-Z)*(d+D)*inv[l],Q),w=mul(a,con(b));
    plus=add(plus,mul(w,ep[phase]));minus=add(minus,mul(w,ep[mod(-phase,Q)]));labels++;
   }
   dual=add(dual,mul(plus,con(minus)));
   if(n2(add(plus,minus.map(x=>-x)))>1e-10)signDiff++;
  }
  assert.ok(n2(add(direct,dual.map(x=>-x)))<1e-15);tests++;
 }
}
assert.ok(ambiguous&&signDiff&&tests===16);
console.log(JSON.stringify({tests,live,ambiguous,signDiff,labels}));
