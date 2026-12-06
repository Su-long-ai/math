#!/usr/bin/env node
'use strict';
const assert = require('node:assert/strict');
const m=(x,p)=>((x%p)+p)%p;
function tables(p) {
 const inv=Array(p).fill(0);inv[1]=1;for(let i=2;i<p;i++)inv[i]=m(-Math.floor(p/i)*inv[p%i],p);
 const d=(x,y)=>{assert.ok(m(y,p));return m(x*inv[m(y,p)],p);};
 const cub=Array.from({length:p},(_,z)=>m(z*z*z,p)),root=Array(p);cub.forEach((z,i)=>root[z]=i);
 const add=(A,B)=>{if(!A)return B;if(!B)return A;const [x,y]=A,[u,v]=B;
   if(x===u && m(y+v,p)===0)return null;
   const t=x===u?d(3*x*x,2*y):d(v-y,u-x),X=m(t*t-x-u,p);return [X,m(t*(x-X)-y,p)];};
 const scale=(A,k)=>{let R=null;while(k){if(k&1)R=add(R,A);A=add(A,A);k>>=1;}return R;};
 const norm=(x,y)=>{const z=root[m(cub[x]+cub[y],p)];assert.ok(z);
   return [d(12*z,x+y), d(36*(x-y),x+y)];};
 const sign=(A)=>{const R=scale(A,(p+1)/2);return R? -1:1;};
 return {d,cub,root,add,scale,norm,sign};
}
const stats={poles:0,radial:0,regular:0,quadRows:0,rowCorr:0,fixture:null};
let maxScaled=0;
for(const p of [5,11,17,23,29,41,53,59,71,89,101,113]) {
 const {d,cub,root,add,scale,norm,sign}=tables(p),keys=new Set;
 for(let x=0;x<p;x++) {const y=root[m(1-cub[x],p)];keys.add(JSON.stringify(norm(x,y)));}
 assert.equal(keys.size,p);
 for(let x=0;x<p;x++) {const y=root[m(1-cub[x],p)];assert.equal(scale(norm(x,y),p+1),null);}
 const Gset=[...new Set([1,2,3,p-1])],Kset=[...new Set([1,2,3,p-1])];
 const val=(P,a,K,G)=>{const [x,y]=P,b=d(K-a*x*x,y*y);
  return {b,w:m(cub[a]+cub[b],p),T:m(a*a*x+b*b*y,p)};
 };
 const point=(P,a,K,G)=>{const [x,y]=P,{b,w,T}=val(P,a,K,G);if(!w)return null;
  const u=d(3*T,w),R=[m(x-u*a,p),m(y-u*b,p)],S=m(cub[R[0]]+cub[R[1]],p);
  assert.equal(S,m(G-3*K*u,p));
  if(!S)return null;
  const U=norm(...R),C=add(scale(norm(...P),2),U);
  const du=U? [U[0],m(-U[1],p)] : null;
  assert.equal(JSON.stringify(add(C,du)),JSON.stringify(scale(norm(...P),2)));
  return {b,R,S,U,C};
 };
 for(const G of Gset)for(const K of Kset){
  const Pts=[];for(let x=1;x<p;x++){const y=root[m(G-cub[x],p)];if(y)Pts.push([x,y]);}
  const rows=[];
  for(let a=0;a<p;a++){
   const r=[];
   for(const P of Pts){
    const [x,y]=P;
    if(a && m(a*(x*x-y*y)-K,p)===0){
      const {b,w,T}=val(P,a,K,G);
      assert.equal(b,m(-a,p));assert.equal(w,0);assert.ok(T);
      // d(x²−y²)/dy = −2y(x+y)/x in this finite nonzero chart.
      assert.ok(m(-2*y*(x+y),p));stats.poles++;
      const bad=Array.from({length:p},(_,b)=>b).filter(b=>!point(P,b,K,G));
      assert.ok(bad.length<=6);
      const radial=d(K*x,G), rr=point(P,radial,K,G);
      assert.ok(rr);assert.equal(rr.S,m(-8*G,p));
      assert.equal(JSON.stringify(rr.R),JSON.stringify([m(-2*x,p),m(-2*y,p)]));stats.radial++;
    }
    const V=point(P,a,K,G);
    if(V){
     const sg=sign(V.C);
     assert.equal(sg,sign(V.U));if(V.U)assert.ok(keys.has(JSON.stringify(V.U)));
     stats.regular++;r.push(sg);
    }else r.push(0);
   }
   stats.quadRows++;rows.push(r);
  }
  for(let i=0;i<p;i++)for(let j=0;j<i;j++){
    const val=rows[i].reduce((v,x,k)=>v+x*rows[j][k],0);
    maxScaled=Math.max(maxScaled,Math.abs(val)/Math.sqrt(p));stats.rowCorr++;
  }
 }
 if(p===23){
   const A=[1,71],B=[24,2],t=A[0]**3+A[1]**3-B[0]**3-B[1]**3,K=d(t/p,3);
   const P=A.map(x=>m(x,p)),a=m((A[0]-B[0])/p,p),G=m(cub[P[0]]+cub[P[1]],p);
   const V=point(P,a,K,G);
   assert.equal(JSON.stringify(V.C),'[11,18]');stats.fixture={p,t,K,G,a,C:V.C,quadratic:sign(V.C)};
 }
}
console.log(JSON.stringify({stats,maxScaled}));
