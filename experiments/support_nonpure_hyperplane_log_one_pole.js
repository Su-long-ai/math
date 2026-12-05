#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0n), sq=x=>x.map(v=>v*v);
const F=x=>dot(x,sq(x));
let rankOneChecks=0,boundaryChecks=0;
for(let a=1n;a<=7n;a++)for(let k=-5n;k<=6n;k++){
 if(!k)continue;
 const R=[a,0n,0n,0n],t=a*a*a+k*a,g=3n*a*a+k;
 for(let u=-3n;u<=3n;u++)for(let v=-4n;v<=4n;v++)for(let w=-4n;w<=4n;w++){
    const d=[k*u,v,w,-g*u-v-w], X=R.map((x,i)=>x+d[i]);
    assert.equal(dot(d,[g,k,k,k]),0n);
    assert.equal(F(X)+k*X.reduce((s,z)=>s+z,0n)-t,3n*a*k*k*u*u+F(d));
    if(!u) assert.equal(F(d),-3n*v*w*(v+w));
    rankOneChecks++;
 }
}
const fixtures=[
 [243n,1600n,-484n,-1587n],
 [2n,-2n,1n,-1n],
];
for(const P of fixtures){
 const A=[P[2]**2n,0n,-(P[0]**2n),0n],B=[0n,P[2]**2n,-(P[1]**2n),0n];
 assert.equal(F(P),0n);assert.equal(dot(sq(P),A),0n);assert.equal(dot(sq(P),B),0n);
 const q00=dot(P,sq(A)),q11=dot(P,sq(B)),q01=dot(P,A.map((z,i)=>z*B[i]));
 assert.notEqual(q00*q11-q01*q01,0n);
 for(let k=-2n;k<=3n;k++)for(let t=-2n;t<=3n;t++)for(let u=-2n;u<=2n;u++)for(let v=-2n;v<=2n;v++)for(let w=-2n;w<=2n;w++){
   if(!k||!t)continue;
   const d=A.map((z,i)=>z*u+B[i]*v), X=P.map((z,i)=>z+d[i]);
   const s=X.reduce((s,z)=>s+z,0n), s0=P.reduce((s,z)=>s+z,0n);
   assert.equal(F(X),3n*(q00*u*u+2n*q01*u*v+q11*v*v)+F(d));
   assert.equal(F(X)+k*w*w*s-t*w*w*w-F(X), k*w*w*(s-s0)+k*w*w*s0-t*w*w*w);
   boundaryChecks++;
 }
}
console.log(JSON.stringify({rankOneChecks,boundaryChecks}));
