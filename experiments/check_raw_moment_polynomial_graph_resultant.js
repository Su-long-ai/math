#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const F=(x,k)=>x*x*x+k*x;
function identities(a,b,c,d,k){
 const s=a+b-c-d,q=a*a+b*b-c*c-d*d,t=F(a,k)+F(b,k)-F(c,k)-F(d,k);
 const DD=s*s-2n*a*s+q, D2=s*s-2n*b*s+q, GG=2n*(t-F(a,k)-F(s-a,k));
 assert.equal(DD,2n*(b-c)*(b-d));assert.equal(D2,2n*(a-c)*(a-d));
 assert.equal(GG,3n*(c+d)*DD);
 assert.equal(3n*q*q+s**4n+4n*k*s*s-4n*t*s,3n*DD*D2);
 return {s,q,t,DD,GG};
}
const trim=p=>{let r=p.slice();while(r.length&&r.at(-1)===0n)r.pop();return r;};
const val=(p,x)=>p.reduceRight((y,z)=>y*x+z,0n);
function det(m){
  const n=m.length;if(n===0)return 1n;const M=m.map(x=>x.slice());let s=1n,prev=1n;
  for(let k=0;k<n-1;k++){
    if(!M[k][k]){
      const r=M.findIndex((row,i)=>i>k&&row[k]);
      if(r<0)return 0n;
      [M[k],M[r]]=[M[r],M[k]];s=-s;
    }
    const a=M[k][k];
    for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){
      const num=M[i][j]*a-M[i][k]*M[k][j];
      assert.equal(num%prev,0n);M[i][j]=num/prev;
    }
    for(let i=k+1;i<n;i++)M[i][k]=0n;prev=a;
  }
  return s*M[n-1][n-1];
}
function res(P,Q){
 const p=trim(P).reverse(),q=trim(Q).reverse();if(!p.length||!q.length)return 0n;
 const m=p.length-1,n=q.length-1;
 const A=Array.from({length:m+n},()=>Array(m+n).fill(0n));
 for(let k=0;k<n;k++)p.forEach((v,i)=>{A[k][k+i]=v;});
 for(let k=0;k<m;k++)q.forEach((v,i)=>{A[n+k][k+i]=v;});
 return det(A);
}
let identitiesCount=0, distinct=0, zeroCross=0, testedCharts=0, nonzeroResultants=0, constantGuards=0;
for(const k of [0n,1n,-3n,17n]){
 const sample=[];
 for(let a=10n;a<=22n;a++)for(let b=10n;b<=22n;b++)for(let c=10n;c<=22n;c++)for(let d=10n;d<=22n;d++){
   const row=identities(a,b,c,d,k);identitiesCount++;
   if(row.DD===0n)zeroCross++;
   if(new Set([a,b,c,d]).size===4){
     distinct++;
     if(row.t&&sample.length<24&&((a*2n+b*3n+c*5n+d*7n)%11n===0n)) sample.push({a,b,c,d,...row});
   }
 }
 for(const z of sample)for(let chart=0;chart<4;chart++){
   let P;
   if(chart===0)P=[z.q];
   if(chart===1)P=[z.q-2n*z.s+3n*z.s*z.s,2n-6n*z.s,3n];
   if(chart===2)P=[z.q-z.s**3n,0n,0n,1n];
   if(chart===3)P=[z.q+z.s*z.s-2n*z.a*z.s,2n*z.a,-1n];
   assert.equal(val(P,z.s),z.q);
   const D=P.concat(Array(Math.max(0,3-P.length)).fill(0n));
   D[1]-=2n*z.a;D[2]+=1n;
   const G=[2n*z.t,-2n*(3n*z.a*z.a+k),6n*z.a,-2n];
   assert.equal(val(D,z.s),z.DD);assert.equal(val(G,z.s),z.GG);
   const resultant=res(D,G);
   assert.equal(z.GG%z.DD,0n);
   if(resultant){assert.equal(resultant%z.DD,0n);nonzeroResultants++;}
   if(trim(D).length<=1){constantGuards++;assert.equal(chart,3);}
   testedCharts++;
 }
}
assert.ok(nonzeroResultants>0&&constantGuards>0&&zeroCross>0);
let geometricExceptions=0, physicalExceptionalHeads=0;
for(const [k,a,b,c,d,a0,H0] of [
  [0n,10n,18n,12n,15n,12n,1n],
  [1n,10n,18n,11n,14n,14n,1n],
  [-3n,10n,16n,12n,13n,10n,6n],
  [17n,10n,16n,12n,13n,10n,1n]
]){
  const z=identities(a,b,c,d,k);
  const S=a0+H0,Q=a0*a0-H0*H0;
  assert.equal(F(a0,k)+F(H0,k),z.t);
  const den=S-z.s, P1=Q-z.q, P0=den*z.q-P1*z.s;
  assert.equal(P0+P1*S,den*Q);
  const D=[P0,P1-2n*a0*den,den];
  const G=[2n*z.t,-2n*(3n*a0*a0+k),6n*a0,-2n];
  assert.equal(val(D,S),0n);assert.equal(val(G,S),0n);assert.equal(res(D,G),0n);
  geometricExceptions++;
  if(a0===a){
    assert.equal(val(D,z.s),den*z.DD);
    assert.ok(val(D,z.s)!==0n);
    physicalExceptionalHeads++;
  }
}
console.log(JSON.stringify({identitiesCount,distinct,zeroCross,testedCharts,nonzeroResultants,constantGuards,geometricExceptions,physicalExceptionalHeads}));
