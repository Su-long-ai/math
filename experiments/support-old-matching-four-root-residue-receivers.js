#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const mod=(a,p)=>((a%p)+p)%p;
const inv=(x,p)=>{let a=mod(x,p),b=p,u=1,v=0;while(b){const q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v];}assert.equal(a,1);return mod(u,p);};
const div=(a,b,p)=>mod(a*inv(b,p),p);
const f=(x,k)=>x*x*x+k*x;
const num=(b,k)=>{const s=b.reduce((u,x)=>u+f(x,k),0),l=b.reduce((u,x)=>u+x,0),z=b.reduce((u,x)=>u+x*x,0)+2*k;
return [1,2,3].map(i=>{const [j,r]=[1,2,3].filter(d=>d!==i);return s-l*(z-b[0]*b[i]-b[j]*b[r]);});};
const count={rawEnough:0,nonzeroMatchingFibres:0,splitExceptional:0,matchingTheta1:0,coarseJet:0,crossedHeadFibres:0};
let maxN=0,maxJet=0,maxHeads=0;
for(const p of [7,11,13,17,19,23,31,37]){
 for(const kap of [0,1,-2]){
 const plane=Array.from({length:p},()=>[]);
 for(let x=0;x<p;x++)for(let y=0;y<p;y++)plane[mod(f(x,kap)+f(y,kap),p)].push([x,y]);
 const Nbins=new Map(),Jbins=new Map(),crossed=new Map();
 for(let G=1;G<p;G++)for(const [x,y] of plane[G])for(const [z,w] of plane[p-G]){
  const B=[x,y,z,w],h=mod(x+y,p),k=mod(z+w,p),U=mod(x-y,p),V=mod(z-w,p);
  if(!h||!k||!mod(h+k,p)||new Set(B).size!==4)continue;
  const A=num(B,kap).map(n=>mod(n,p)),th=div(k,h,p),alpha=div(4*G,3,p),a=mod(div(4*(1+th*th),3,p)-2*th,p);
  assert.equal(A[0],mod(G*(inv(th,p)-th),p));
  assert.equal(mod(U*U,p),mod(div(-h*h-4*kap,3,p)+div(alpha,h,p),p));
  assert.equal(mod(V*V,p),mod(div(-th*th*h*h-4*kap,3,p)-div(alpha,th*h,p),p));
  count.rawEnough++;
  if(th===1)count.matchingTheta1++;
  if(kap===0&&mod(th*th-th+1,p)===0){
   assert.ok((mod(z-th*x,p)===0&&mod(w-th*y,p)===0)||(mod(z-th*y,p)===0&&mod(w-th*x,p)===0));
   count.splitExceptional++;continue;
  }
  for(let j=1;j<3;j++){
   const sign=j===1?1:-1,J=sign*V;
   const B0=mod(div(4*(A[j]-A[0]),1+th,p)-alpha*(1-inv(th,p)),p);
   assert.equal(mod(2*U*J,p),mod(a*h*h+div(8*kap,3,p)+div(B0,h,p),p));
   const id=[G,A[0],A[j],j].join(','),nv=(Nbins.get(id)||0)+1;Nbins.set(id,nv);maxN=Math.max(maxN,nv);assert.ok(nv<=48);count.nonzeroMatchingFibres++;
  }
  const dx=mod(x+z,p),dy=mod(y+w,p),W=mod(dx**3+dy**3,p);
  if(W){
   const H=mod((1+th)*(h*h*(1+th)**2+3*(U+V)**2),p);
   assert.equal(div(-x*w+y*z,2*W,p),div(V-th*U,H,p));
   const id=[G,A[0],div(V-th*U,H,p)].join(','),nv=(Jbins.get(id)||0)+1;
   Jbins.set(id,nv);maxJet=Math.max(maxJet,nv);assert.ok(nv<=36);count.coarseJet++;
  }
 }
 // Fixed distinct crossed original heads, fresh as well as old levels.
 for(let x=0;x<p;x++)for(let u=0;u<p;u++)if(x!==u)for(let y=0;y<p;y++)if(x!==y)for(let v=0;v<p;v++)if(u!==v){
   const s=mod(f(x,kap)-f(y,kap)-f(u,kap)+f(v,kap),p);
   const N=mod(num([x,-y,-u,v],kap)[0],p);
   const id=[x,u,s,N].join(','),k=(crossed.get(id)||0)+1;crossed.set(id,k);assert.ok(k<=9);
   count.crossedHeadFibres++;maxHeads=Math.max(maxHeads,k);
 }
 }
}
console.log(JSON.stringify({count,maxN,maxJet,maxHeads}));
