#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const add=(m,k,v=1)=>m.set(k,(m.get(k)||0)+v);
function dif(a,b){const m=new Map;for(const x of a)for(const y of b)add(m,x-y);return m}
function fold(a,b) {const m=new Map;for(const [x,v] of a)for(const [y,w] of b)add(m,x+y,v*w);return m}
let tests=0, bins=0, total=0;
for(let seed=1;seed<=180;seed++){
  const k=(seed%29)-14, f=x=>x**3+k*x;
  const A=Array.from({length:26},(_,i)=>i-10).filter(x=>((x*x+seed*x+seed)%17+17)%17<5+seed%8);
  const X=A.map(f), n=X.length;
  const P=dif(X,X), R=fold(P,P), E4=R.get(0), E6=fold(R,P).get(0);
  const C=Array.from({length:95},(_,i)=>i-47);
  const S=[...new Set(C.map(x=>seed%3===0 ? 2*f(x) : seed%3===1 ? x*x+seed*x : 5*x*x*x+2*x*x+seed))];
  const PS=dif(S,S), L=Math.max(1,...Array.from(PS.entries()).filter(x=>x[0]).map(x=>x[1]));
  const byBin=new Map;
  for(const t of S) { const b=R.get(t)||0;if(!b)continue;total+=b;if(!byBin.has(Math.floor(Math.log2(b))))byBin.set(Math.floor(Math.log2(b)),[]);byBin.get(Math.floor(Math.log2(b))).push(t); }
  assert(E6<=n*n*E4);
  for(const [ell,T] of byBin){
    const B=2**ell, J=T.length, D=dif(T,T), Y=T.reduce((s,t)=>s+R.get(t),0);
    let mix=0;for(const [v,r] of P)mix+=r*(D.get(v)||0);
    assert.equal(D.get(0),J);
    assert(mix<=P.get(0)*J+L*(n*n-P.get(0)));
    assert(B*J<=Y && Y*Y<=E6*mix);
    assert(Math.max(...T.map(t=>R.get(t)))<=E4);
    if(J>=n)assert(B*B*J<=E6*(P.get(0)+L*n));
    else assert(B*B*J<=E4*E4*n);
    bins++;
  }
  tests++;
}
console.log("verified",tests,"literal stocks,",bins,"dyads,",total,"weighted ordered quartets on Sidon level menus");
