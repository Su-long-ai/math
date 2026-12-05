#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0n);
const sq=x=>x.map(v=>v*v);
const F=x=>dot(x,sq(x));
const fixtures=[
 {P:[243n,1600n,-484n,-1587n],A:[-2073280n,185757n,-1507380n,0n],R:[-243n,-1600n,-484n,-1587n]},
 {P:[1n,-1n,0n,0n],A:[0n,0n,1n,-4n],R:[1n,1n,2n,1n]},
];
let validRows=0, factorChecks=0, branchMinorChecks=0, literalSexticChecks=0;
for(const {P,A,R} of fixtures){
 const a=F(A),t=F(R),D=3n*dot(R,sq(P));
 const B=6n*dot(R,A.map((v,i)=>v*P[i])),C=3n*dot(R,sq(A));
 assert.notEqual(a,0n); assert.notEqual(t,0n); assert.notEqual(D,0n);
 assert.notEqual(B*B-4n*C*D,0n);
 assert.equal(F(P),0n);assert.equal(dot(A,sq(P)),0n);assert.equal(dot(P,sq(A)),0n);
 assert.equal(dot(P,sq(R)),0n);assert.equal(dot(A,sq(R)),0n);
 // Local projective cubic: at R the tangent cone is Cx²+Bxy+Dy²;
 // at infinity the only point is x=0 and the W derivative is D.
 for(let x=-5n;x<=5n;x++)for(let y=-4n;y<=4n;y++)for(let w=-3n;w<=3n;w++){
   const raw=R.map((v,i)=>w*v+x*A[i]+y*P[i]);
   assert.equal(F(raw)-t*w*w*w,a*x*x*x+w*(C*x*x+B*x*y+D*y*y));
   factorChecks++;
 }
 if(P.every(Boolean)){
   for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
     assert.notEqual(P[i]*A[j]-P[j]*A[i],0n);
     branchMinorChecks++;
   }
 }
 const t1=a*a*a*t;
 for(let m=10000n;m<10200n;++m){
   const z=A.map((x,i)=>x+m*P[i]),q=3n*dot(R,sq(z));
   const x=R.map((x,i)=>a*x-q*z[i]);
   assert.equal(F(x),t1);
   assert.equal(x.filter(y=>y>0n).length,2);
   assert.equal(new Set(x.map(y=>y<0n?-y:y)).size,4);
   if(!P[2]){
     const h=x[0]+x[1],r=2n,b=x[3]+r*r*x[2],c=1n+r**3n;
     assert.equal(4n*b*b*b,(4n*t1-h*h*h)*c*c);
     literalSexticChecks++;
   }
   validRows++;
 }
}
console.log(JSON.stringify({validRows,factorChecks,branchMinorChecks,literalSexticChecks}));
