#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const sum=a=>a.reduce((z,x)=>z+x,0n),F=(x,k)=>sum(x.map(y=>y**3n+k*y));
const A=[243n,1600n,-484n,-1587n],G=sum(A);
const B=[A[1]**2n,-(A[0]**2n),0n,0n].map(b=>b*G);
const H=sum(B),k=-3n*sum(A.map((a,i)=>a*B[i]**2n))/G,t=F(B,k);
assert.notEqual(G,0n);assert.notEqual(k,0n);assert.notEqual(t,0n);
assert.equal(sum(A.map((a,i)=>a*a*B[i])),0n);assert.equal(F(A,0n),0n);
assert.notEqual(27n*t*t+64n*k**3n,0n);assert.notEqual(108n*t*t+64n*k**3n,0n);
const gates=[];
for(let j=1;j<4;j++){
 const W=A[0]+A[j],u=B[0]+B[j],R=B.map((b,i)=>W*b-u*A[i]),h=sum(R);
 assert.equal(R[0]+R[j],0n);
 assert.equal(sum(R.map(x=>x**3n+k*W*W*x)),t*W**3n);
 gates.push({R,h,W,j});
}
let reconstruction=0,affine=0,boundary=0,eckardt=0;
for(let i=1;i<4;i++){
 const [g,h]=gates.filter(x=>x.j!==i),D=g.h*h.W-h.h*g.W;
 assert.notEqual(D,0n);
 const c=g.R[i]*h.W-h.R[i]*g.W,d=g.h*h.R[i]-h.h*g.R[i];
 assert.equal(c*G,A[i]*D); assert.equal(c*H+d,B[i]*D);
 reconstruction++;
}
for(const p of [7,11,13,17]){
 const m=x=>(x%p+p)%p,inv=x=>{for(let i=1;i<p;i++)if(m(x*i)===1)return i;throw Error("zero");};
 const sum=x=>m(x.reduce((a,b)=>a+b,0)),cube=X=>sum(X.map(x=>x**3));
 const tt=[1,2,3,4].find(t=>m(27*t*t+64)&&m(108*t*t+64));
 let e=0;
 function zeroForm(cov,weights){
   const j=cov.findIndex(Boolean),B=cov.flatMap((_,i)=>i===j?[]:[cov.map((_,l)=>i===l?1:l===j?m(-cov[i]*inv(cov[j])):0)]);
   return B.every(u=>B.every(v=>sum(u.map((x,i)=>weights[i]*x*v[i]))===0));
 }
 for(let z=0;z<p**4;z++){
   let j=z,X=[];for(let i=0;i<4;i++){X.push(j%p);j=Math.floor(j/p);}
   if(m(cube(X)+sum(X)-tt)!==0)continue;
   const cov=X.map(x=>m(3*x*x+1));assert(cov.some(Boolean));
   assert(!zeroForm(cov,X));affine++;
 }
 for(let j=0;j<4;j++)for(let i=0;i<p**(3-j);i++){
   let u=i,X=[0,0,0,0];X[j]=1;for(let a=j+1;a<4;a++){X[a]=u%p;u=Math.floor(u/p);}
   if(cube(X)!==0)continue;
   const cov=[...X.map(x=>m(x*x)),0],weights=[...X,m(sum(X)*inv(3))];
   const z=zeroForm(cov,weights),expected=X.filter(Boolean).length===2&&sum(X)===0;
   assert.equal(z,expected);
   if(z)e++;
   boundary++;
 }
 assert.equal(e,6);eckardt+=e;
}
console.log(JSON.stringify({reconstruction,affine,boundary,eckardt}));
