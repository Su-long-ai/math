#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const abs=x=>x<0n?-x:x;
const rd=x=>{let s=x<0n?-1n:1n;x=abs(x);for(let p=2n;p*p<=x;p++)while(x%(p*p)===0n)x/=p*p;return s*x;};
const root=x=>{if(x<0n)return null;let lo=0n,hi=1n;while(hi*hi<x)hi*=2n;while(hi-lo>1n){const m=(lo+hi)/2n;if(m*m>=x)hi=m;else lo=m;}return hi*hi===x?hi:x===0n?0n:null;};
let nonpure=0, pure=0;
for(let k=-23n;k<=23n;k++)for(let z=-300n;z<=300n;z++){
  const F=z*z*z+k*z, D=-4n*k*k*k-27n*F*F;
  assert.equal(D,(3n*z*z+k)**2n*(-3n*z*z-4n*k));
  if(k&&D){const d=rd(-3n*z*z-4n*k),v=root((-3n*z*z-4n*k)/d);assert.ok(v!==null);assert.equal((3n*z)**2n+3n*d*v*v,-12n*k);nonpure++;}
  if(!k&&D){assert.equal(rd(D),-3n);pure++;}
}
const mod=x=>(x%3+3)%3;
function rank(M,n){
  const a=M.map(r=>r.map(mod));let i=0;
  for(let j=0;j<n&&i<a.length;j++){
    const v=a.findIndex((r,k)=>k>=i&&r[j]);
    if(v<0)continue;
    [a[i],a[v]]=[a[v],a[i]];
    const b=a[i][j];a[i]=a[i].map(x=>mod(b*x));
    for(let t=0;t<a.length;t++)if(t!==i){const k=a[t][j];a[t]=a[t].map((x,h)=>mod(x-k*a[i][h]));}
    i++;
  }
  return i;
}
let branchModels=0;
for(let r=3;r<=11;r++)for(let msk=0;msk<2**r;msk++){
  const exps=Array.from({length:r},(_,i)=>1+((msk>>i)&1));
  if(mod(exps.reduce((a,b)=>a+b,0)))continue;
  const rel=[exps];
  const differences=Array.from({length:r-1},(_,i)=>Array.from({length:r},(_,j)=>j===i?1:j===r-1?-1:0));
  assert.equal(rank(rel.concat(differences),r)-rank(rel,r),r-2);
  if(r===3){
    const v=differences[0];
    const cyc=[v[2],v[0],v[1]], tr=[v[1],v[0],v[2]];
    assert.equal(rank(rel.concat([cyc.map((x,i)=>x-v[i])]),r),1);
    assert.equal(rank(rel.concat([tr.map((x,i)=>x+v[i])]),r),1);
  }
  branchModels++;
}
console.log('discriminant/norm checks (nonpure '+nonpure+', pure '+pure+'); cubic branch relation and sign models '+branchModels+'.');

let duplicateNorm=0;
for(let k=-45n;k<=20n;k++)for(let z=-30n;z<=30n;z++)for(let q=-30n;q<=30n;q++)if(z!==q){
  if(z*z*z+k*z!==q*q*q+k*q)continue;
  assert.equal((2n*z+q)**2n+3n*q*q,-4n*k);
  duplicateNorm++;
}
assert.ok(duplicateNorm>0);
console.log('integer quadratic-branch collisions='+duplicateNorm+'.');
