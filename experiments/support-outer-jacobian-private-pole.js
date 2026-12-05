#!/usr/bin/env node
"use strict";
// Exact algebra regression, not evidence that the critical branch is occupied.
const assert=require("node:assert/strict");
const q=421,p=131,h=20629;
const cube=x=>x**3;
const A=[22,213,155,181], B=[51,73,20,79];
const level=v=>cube(v[0])+cube(v[1])-cube(v[2])-cube(v[3]);
const T=cube(B[0])+cube(B[1])-cube(A[0])-cube(A[1]);
assert.equal(level(A),h);assert.equal(level(B),h);assert.equal(h%q,0);
assert(T!==0&&T%p===0);
const mod=(x,m=q)=>(x%m+m)%m;
for (const Q of [p,q]) for(const get of [x=>x,cube]){
  const arr=[...A,...B].map(x=>mod(get(x),Q));
  assert.equal(new Set(arr.flatMap(x=>[x,mod(-x,Q)])).size,16);
}
const inv=x=>{ x=mod(x); assert(x!==0); let z=1; for(let i=0;i<q-2;i++) z=mod(z*x); return z; };
const c=x=>[mod(x),0,0,0], variable=(x,i)=>{ const v=c(x);v[i+1]=1;return v; };
const add=(a,b)=>a.map((x,i)=>mod(x+b[i]));
const neg=a=>a.map(x=>mod(-x)), sub=(a,b)=>add(a,neg(b));
const mu=(a,b)=>[mod(a[0]*b[0]),...a.slice(1).map((x,i)=>mod(x*b[0]+a[0]*b[i+1]))];
const div=(a,b)=>{
  const u=inv(b[0]),v=mod(u*u);
  return [mod(a[0]*u),...a.slice(1).map((x,i)=>mod(x*u-a[0]*v*b[i+1]))];
};
const f=a=>mu(a,mu(a,a)), Q=(a,b)=>add(add(mu(a,a),mu(a,b)),mu(b,b));
const chord=(x,y,a,w,reg)=>{
  const j=sub(x,y),r=sub(a,w),d=sub(a,x);
  const zeta=mu(sub(sub(f(x),f(y)),sub(f(a),f(w))),div(r,sub(j,r)));
  const lambda=sub(div(Q(a,w),Q(x,y)),div(r,j));
  const Den=sub(mu(d,Q(w,y)),mu(sub(w,y),Q(a,x)));
  const th=div(mu(lambda,Q(a,x)),Den);
  return [zeta,reg?th:mu(d,th)];
};
const logd=v=>v.map((a,i)=>i===0?0:mod(a*inv(v[0])));
const x=variable(A[0],0),y=variable(A[2],1),z=variable(A[3],2);
const fa=mod(3*A[2]**2),fb=mod(3*A[3]**2);
const [z1,th1]=chord(x,y,c(B[0]),c(B[2]),false),l1=logd(th1);
const dt=v=>mod(fb*v[2]-fa*v[3]);
let tested=0,zeroAtX=0;
for(let W=1;W<q;W++){
  let z2,l2r;
  try{const t=chord(x,z,c(A[0]),c(W),true); z2=t[0];l2r=logd(t[1]);}catch(e){continue;}
  assert.equal(z2[3],mod((A[0]-W)*(W+2*A[3])));
  const residue=dt(sub(z2,z1));
  assert.equal(residue,mod(-fb*z1[2]-fa*(A[0]-W)*(W+2*A[3])));
  if(residue===0) zeroAtX++;
  for(let AA of [B[1], (W+24)%q, (W*W+8)%q]){
    if(AA===A[0])continue;
    let d1,d2,t1,t2;
    try{[d1,t1]=chord(x,z,c(AA),c(W),true);[d2,t2]=chord(x,z,c(AA),c(W),false);
      t1=logd(t1);t2=logd(t2);
    }catch(e){continue;}
    const Z=sub(d1,z1), L=sub(t2,l1), L0=sub(t1,l1);
    const F=mod(Z[1]*dt(L)-dt(Z)*L[1]);
    const F0=mod(Z[1]*dt(L0)-dt(Z)*L0[1]);
    assert.equal(mod((AA-A[0])*F),mod((AA-A[0])*F0+dt(Z))); tested++;
  }
}
assert(tested>1000&&zeroAtX<=2);
console.log({q,p,h,T,tested,possibleZeroResidues:zeroAtX});
