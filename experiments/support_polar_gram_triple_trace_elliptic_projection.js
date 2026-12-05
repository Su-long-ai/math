#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
let raw=0,dirs=0,coneChecks=0,infinityChecks=0,gram=0;
for(const p of [11,13,17,19])for(const k of [0,1,3]){
 const m=x=>(x%p+p)%p, inv=x=>{for(let j=1;j<p;j++)if(m(x*j)===1)return j;throw Error("zero");};
 const sum=a=>m(a.reduce((x,y)=>x+y,0)), dot=(a,b)=>sum(a.map((x,i)=>x*b[i]));
 const range=Array.from({length:p},(_,i)=>i);
 const V=[];
 for(let j=0;j<4;j++)for(let a=0;a<p**(3-j);a++){
   const v=Array(4).fill(0);v[j]=1;let q=a;
   for(let i=j+1;i<4;i++){v[i]=q%p;q=Math.floor(q/p);}
   V.push(v);
 }
 const centered=a=>[m(a[0]-a[1]),m(a[0]-a[2]),m(a[0]-a[3])];
 const det=M=>m(M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])-M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])+M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]));
 let local=0;
 for(let j=1;j<range.length**4&&local<60;j++){
   let J=(j*7919+j*j*73)%(p**4);const X=[];
   for(let i=0;i<4;i++){X.push(J%p);J=Math.floor(J/p);}
   if(X.some(x=>x===0)||[1,2,3].some(i=>m(X[0]+X[i])===0))continue;
   const h=sum(X),t=sum(X.map(x=>x*x*x+k*x)),g=X.map(x=>m(3*x*x+k));
   if(!t||!m(27*t*t+64*k**3)||!m(108*t*t+64*k**3))continue;
   if(!m(9*t-3*k*h+k*k*sum(X.map(inv))))continue;
   const pp=centered(X);if(!pp.some(Boolean)||(!sum(g)&&!dot(g,X)))continue;
   const L=V.filter(v=>!dot(g,v)&&!dot(X,v.map(y=>m(y*y)))&&!sum(v.map(y=>m(y*y*y))));
   if(L.length<1)continue;
   local++;raw++;
   for(const v of L){
     dirs++;
     for(const j of [1,2,3]){
       const u=m(X[0]+X[j]),d=m(X[0]-X[j]),W=m(v[0]+v[j]);
       const R=X.map((x,i)=>m(W*x-u*v[i]));
       const ix=[1,2,3].filter(i=>i!==j);
       const [x,y]=ix.map(i=>X[i]), [r,s]=ix.map(i=>R[i]),D=m(R[0]-R[j]);
       assert.equal(m(R[0]+R[j]),0);
       assert.equal(m(r**3+s**3+k*(r+s)*W*W-t*W**3),0);
       assert.equal(m(3*u*d*D+2*(3*x*x+k)*r+2*(3*y*y+k)*s+(4*k*h-6*t)*W),0);
       assert.equal(m((3*D*D+4*k*W*W)*u+12*(r*r*x+s*s*y)+4*k*(x+y)*W*W-12*t*W*W+8*k*(r+s)*W),0);
       coneChecks++;if(!W)infinityChecks++;
     }
   }
   for(let a=0;a<L.length;a++)for(let b=a+1;b<L.length;b++)for(let c=b+1;c<L.length;c++){
     const vs=[L[a],L[b],L[c]];
     const G=vs.map(v=>vs.map(w=>sum(v.map((u,i)=>m(X[i]*u*w[i])))));
     assert.notEqual(det(G),0);
     // The Gram matrix is invertible, so after it the rank modulo the
     // centered row is just the rank of the three centered actual directions.
     const imgs=vs.map(centered);
     assert(imgs.some((u,i)=>imgs.some((v,j)=>i!==j&&det([pp,u,v])!==0)));
     gram++;
   }
 }
}
assert(gram>0);assert(infinityChecks>0);
console.log(JSON.stringify({raw,dirs,coneChecks,infinityChecks,gram}));
