#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict'),mod=(x,p)=>((x%p)+p)%p;
const f=x=>x*x*x,n=120,score=new Map();
for(let x=1;x<=n;x++)for(let y=1;y<=n;y++)if(x!==y){
  const g=f(x)-f(y);if(!score.has(g))score.set(g,[]);
  score.get(g).push([x,y]);
}
const levels=[4,7,8,14,26,28,35,45,126,147];
const banks=[5,7,11],Q=banks.reduce((a,b)=>a*b,1);
const asKey=(z,p)=>z.map(x=>mod(x,p)).join(',');
let crtAtoms=0,scorePairs=0,pairExact=0,actualRows=0,monomials=0;
for(const C of levels){
  const rows=[];
  for(const [g,left] of score){
    const right=score.get(g-C);if(!right)continue;
    for(const [x,y] of left)for(const [u,v] of right){
      const z=[x,y,u,v], w=1+mod(x+2*y+3*u+5*v,7);
      if(new Set(z).size!==4)continue;
      rows.push({z,g,w});assert.equal(f(x)-f(y)-f(u)+f(v),C);actualRows++;
    }
  }
  const total=X=>X.reduce((a,r)=>a+r.w,0),m=total(rows);
  if(m===0)continue;
  let nodes=[rows],Bprod=1;
  for(const p of banks){
    const next=new Map(),B=p===5?100:p===7?325:1331;
    Bprod*=B;
    for(const node of nodes){
      const mm=total(node),types=new Map();
      for(const r of node){
        const key=asKey(r.z,p),prefix=asKey(r.z.slice(0,3),p);
        if(!types.has(prefix))types.set(prefix,new Map());
        let L=types.get(prefix);if(!L.has(key))L.set(key,[]);
        L.get(key).push(r);
      }
      for(const C0 of types.values()){
        assert.ok(C0.size<=3); // monic degree three actual fourth raw root
        const mass0=Array.from(C0.values()).reduce((x,Z)=>x+total(Z),0);
        if(mass0*p**3>B*mm)continue; // same genuine raw-triple fit/mask
        for(const Z of C0.values()){
          assert.ok(p**3*total(Z)<=B*mm);
          const old=asKey(Z[0].z,banks.slice(0,banks.indexOf(p)+1).reduce((a,b)=>a*b,1));
          assert.ok(!next.has(old));
          next.set(old,Z);
        }
      }
    }
    nodes=Array.from(next.values());
  }
  const stock=nodes.flat(),m0=total(stock),gBins=new Map(),chk=new Set();
  for(const Z of nodes){
    const key=asKey(Z[0].z,Q);
    assert.ok(!chk.has(key));chk.add(key);
    assert.ok(Z.every(r=>asKey(r.z,Q)===key));assert.ok(Q**3*total(Z)<=Bprod*m);
    crtAtoms++;
  }
  for(const r of stock){const u=mod(r.g,Q);if(!gBins.has(u))gBins.set(u,[]);gBins.get(u).push(r);}
  const mass=Array.from(gBins.values()).reduce((a,Z)=>a+total(Z)**2,0);assert.ok(mass*Q>=m0*m0);
  for(const bin of gBins.values())for(const E of bin)for(const F of bin){
    assert.equal(mod(E.g-F.g,Q),0);scorePairs++;
    if(E.g!==F.g)pairExact++;
  }
}
function compositions(m,d,left=[]){if(d===1)return [[...left,m]];
const r=[];for(let i=0;i<=m;i++)r.push(...compositions(m-i,d-1,[...left,i]));return r;}
for(let m=1;m<=5;m++)for(let is=2;is<=4;is++){
  const polys=compositions(m,5).filter(C=>C.slice(1,is+1).every(e=>e%3===0));
  for(const a of polys){
    const rot=a.slice(1,is+1);
    assert.ok(rot.reduce((u,v)=>u+v,0)<6);
    if(m<=2)assert.ok(rot.every(e=>!e));
    monomials++;
  }
}
assert.ok(actualRows>100&&crtAtoms>0&&scorePairs>0);
console.log('actual rows='+actualRows+'; retained CRT atoms='+crtAtoms+'; co-bin pairs='+scorePairs+
  '; nonzero true co-bin lags='+pairExact+'; rotation monomials='+monomials+'.');
