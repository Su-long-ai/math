#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const sum=x=>x.reduce((a,v)=>a+v,0n);
const F=(X,k=0n,W=1n)=>sum(X.map(x=>x**3n+k*W*W*x));
const T=X=>{const h=sum(X);return X.map((x,i)=>i===0?-h-x:h-x);};
const prod=X=>X.slice(1).reduce((a,x)=>a*(X[0]+x),1n);
let identity=0,gate=0,twoGate=0;
for(let a=-5n;a<=5n;a++)for(let b=-5n;b<=5n;b++)for(let c=-5n;c<=5n;c++)for(let d=-5n;d<=5n;d++){
 const X=[a,b,c,d],Y=T(X);
 assert.deepEqual(T(Y),X);assert.equal(sum(Y),sum(X));assert.equal(F(Y,17n,3n)-F(X,17n,3n),-6n*prod(X));
 identity++;
}
const A=[243n,1600n,-484n,-1587n],G=sum(A);assert.equal(F(A),0n);assert.notEqual(G,0n);
const bases=[
 [A[1]**2n,-(A[0]**2n),0n,0n],
 [A[3]**2n,-(A[3]**2n),-(A[3]**2n),-(A[0]**2n)+A[1]**2n+A[2]**2n],
].map(B=>B.map(x=>G*x));
for(let i=0;i<bases.length;i++){
 const B=bases[i],q=sum(A.map((a,j)=>a*B[j]**2n)),k=-3n*q/G,t=F(B,k);
 assert.equal(k*G,-3n*q);
 assert.notEqual(k,0n);assert.notEqual(t,0n);
 assert.notEqual(27n*t*t+64n*k**3n,0n);assert.notEqual(108n*t*t+64n*k**3n,0n);
 assert.equal(sum(A.map((a,j)=>a*a*B[j])),0n);
 const params=[];
 for(const j of [1,2,3]){
   const W=A[0]+A[j],u=B[0]+B[j],X=B.map((x,k)=>W*x-u*A[k]),Y=T(X);
   assert.notEqual(W,0n); assert.equal(X[0]+X[j],0n);assert.equal(Y[0]+Y[j],0n);
   const [v,w]=[1,2,3].filter(k=>k!==j);
   assert.equal(Y[v],X[w]);assert.equal(Y[w],X[v]);
   assert.equal(F(X,k,W),t*W**3n);assert.equal(F(Y,k,W),t*W**3n);
   params.push([u,W]);gate++;
 }
 const equal=(x,y)=>x[0]*y[1]===x[1]*y[0];
 assert.equal(equal(params[0],params[1]),i===1);
 assert(!equal(params[0],params[2]));assert(!equal(params[1],params[2]));
 for(let s=-10n;s<=10n;s++){
   const X=B.map((b,j)=>b+s*A[j]),Y=T(X),U2=X[0]+X[1],U3=X[0]+X[2],U4=X[0]+X[3];
   assert.equal(F(X,k),t);assert.equal(F(Y,k)-t,-6n*U2*U3*U4);
   if(i===1)for(let a=-4n;a<=4n;a++){
     const c=a*U2,D=Y[0]-Y[3],Z=[Y[0]+c,Y[1],Y[2],Y[3]-c];
     assert.equal(F(Z,k)-t,-3n*U4*(2n*U2*U3+c*(D+c)));twoGate++;
   }
 }
 if(i===1){
   const W=params[0][1],u=params[0][0],R=B.map((x,k)=>W*x-u*A[k]),Y=T(R);
   assert.notEqual(sum(R),0n);assert.equal(Y[0]-Y[3],-sum(R));
 }
}
console.log(JSON.stringify({identity,gate,twoGate}));
