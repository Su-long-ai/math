#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const md=(x,p)=>((x%p)+p)%p;
const inv=(x,p)=>{let a=md(x,p),b=p,u=1,v=0;while(b){const q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v];}assert.equal(a,1);return md(u,p);};
const summary={closed:0,zeroArea:0,threeNonzeroPairs:0,closuresByScaling:0,numericSixth:0,maxFixedUZeroPerP:0};
for(const [p,c] of [[11,1],[17,2],[19,3],[23,1],[29,5],[31,7]]){
 let all=0,zero=0,noDiag=0,orb=0;
 const I=Array.from({length:p},(_,i)=>i),h=inv(2,p),l=2;
 const f=(x)=>md(c*inv(x*x,p),p);
 const om=(u,v,U,V)=>md(v*U-u*V,p);
 const Bins=Array.from({length:p*p},()=>[]),Pairs=[];
 const ps=(u,v)=>p*md(u,p)+md(v,p);
 for(let x=1;x<p;x++)for(let y=1;y<p;y++){
  const u=md(x-y,p),v=md(f(x)-f(y),p),w=md(h*(x*f(y)-y*f(x)),p);
  if(u){
   const s=md(x+y,p),d=inv(md(s*s-u*u,p)**2,p);
   assert.equal(v,md(-16*c*u*s*d,p));
   assert.equal(w,md(2*c*u*(3*s*s+u*u)*d,p));
  }
  const P=[u,v,w];Pairs.push(P);Bins[ps(u,v)].push(P);
 }
 const zeroAtUV=new Map();
 for(const [x,y,w] of Pairs)for(const [X,Y,W] of Pairs){
  const u=md(-x-X,p),v=md(-y-Y,p),e=md(w+W+h*om(x,y,X,Y),p),bin=Bins[ps(u,v)];all+=bin.length;
  for(const [_u,_v,z] of bin)if(md(e+z,p)===0){zero++;if(x&&X&&u){noDiag++;const key=ps(x,X);zeroAtUV.set(key,(zeroAtUV.get(key)||0)+1);}}
 }
 const sum=(p*zero-all)/(p-1);assert.equal(sum,Math.round(sum));assert.ok(sum>=0);
 const C=I.map(i=>Math.cos(2*Math.PI*i/p)),S=I.map(i=>Math.sin(2*Math.PI*i/p));
 const ang=(x,y)=>md(h*md(x+y,p)*f(x-y),p);
 const R=I.map(()=>I.map(()=>0)),J=I.map(()=>I.map(()=>0)); 
 for(const x of I)for(const y of I)for(const z of I)if(z!==x&&z!==y){const a=md(ang(x,z)-ang(y,z),p);R[x][y]+=C[a];J[x][y]+=S[a];}
 let num=0;
 for(const x of I)for(const y of I)for(const z of I){
  const a=R[x][y]*R[y][z]-J[x][y]*J[y][z];
  const b=R[x][y]*J[y][z]+J[x][y]*R[y][z];
  num+=a*R[z][x]-b*J[z][x];
 }
 assert.ok(Math.abs(num-p*sum)<1e-5);
 for(let x=1;x<p;x++)for(let y=1;y<p;y++){
  const u=md(x-y,p),v=md(f(x)-f(y),p),w=md(h*(x*f(y)-y*f(x)),p);
  const X=md(l*x,p),Y=md(l*y,p);
  assert.equal(md(X-Y,p),md(l*u,p));
  assert.equal(md(f(X)-f(Y),p),md(v*inv(l*l,p),p));
  assert.equal(md(h*(X*f(Y)-Y*f(X)),p),md(w*inv(l,p),p));orb++;
 }
 for(let a=1;a<p;a++)for(let b=1;b<p;b++)if(a!==b){const A=inv(a,p),B=inv(b,p);
  assert.equal(md(2*md(a+b,p)*a*b*inv((a-b)**2,p),p),md(2*md(A+B,p)*inv((A-B)**2,p),p));
 }
 summary.closed+=all;summary.zeroArea+=zero;summary.threeNonzeroPairs+=noDiag;summary.closuresByScaling+=orb;summary.numericSixth++;
 summary.maxFixedUZeroPerP=Math.max(summary.maxFixedUZeroPerP,...[...zeroAtUV.values()].map(z=>z/p));
}
console.log(JSON.stringify(summary));
