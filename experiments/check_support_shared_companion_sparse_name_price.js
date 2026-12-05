#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const cases=[
 {k:0,S:5207040,X:[402,899,-923],R:[[216,248,-272],[264,416,-440]],p:[31,23],onLine:true},
 {k:1,S:-7902,X:[17,19,-27],R:[[10,54,-55],[2,14,-22],[13,27,-31]],p:[7,5],onLine:false},
 {k:0,S:5207040,X:[402,899,-923],R:[[216,248,-272],[264,416,-440],[181,182,-189],[260,444,-464]],p:[31,23],onLine:true},
 {k:1,S:-9270,X:[1,2,-21],R:[[8,23,-28],[81,137,-146],[98,195,-203],[30,62,-65]],p:[7,5],onLine:false}
];
const B=v=>v.map(BigInt);
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,abs=x=>x<0n?-x:x;
const sub=(x,y)=>x.map((v,i)=>v-y[i]), cross=(a,b)=>[
  a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]
];
const dot=(a,b)=>a.reduce((t,v,i)=>t+v*b[i],0n);
const normal=t=>[1n,t,t*t];
const divs=N=>{N=abs(N);let out=[];for(let x=1n;x*x<=N;x++)if(N%x===0n){
  out.push(x,-x);if(x*x!==N)out.push(N/x,-N/x);
}return out;};
let algebra=0,line=0,divisor=0;
for(const {k,S,X,R,p,onLine} of cases){
  const F=x=>x*x*x+BigInt(k)*x, score=x=>x.reduce((a,v)=>a+F(v),0n);
  const Q=p.reduce((a,b)=>a*BigInt(b),1n), X0=B(X), ref=R.map(B);
  const m=ref.length;
  assert.equal(score(X0),BigInt(S));
  for(const R of ref){assert.equal(score(R),BigInt(S));assert(R.every((a,i)=>a!==X0[i]));}
  for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)assert(ref[i].every((x,k)=>x!==ref[j][k]));
  const d=m===2?1:2, pairs=m===2?[[0,1]]:Array.from({length:m},(_,i)=>[i,(i+1)%m]);
  const assignment=p.map(q=>{
     const j=ref.findIndex(r=>r.every((u,i)=>(u-X0[i])%BigInt(q)===0n));
     assert(j>=0);return j;
  });
  assert.equal(assignment[0],0);assert.equal(assignment[1],1);
  const P=(x,t)=>pairs.map(([i,j])=>dot(normal(t),cross(sub(x,ref[i]),sub(ref[j],ref[i]))));
  const select=[];
  for(let t=0n;t<=2n*BigInt(pairs.length)+5n;t++){
    const vals=P(X0,t);
    assert.equal(vals.reduce((a,b)=>a*b,1n)%Q**BigInt(d),0n);
    p.forEach((q,h)=>pairs.forEach(([i,j],n)=>{
      if(i===assignment[h]||j===assignment[h])assert.equal(vals[n]%BigInt(q),0n);
    }));
    if(vals.every(u=>u!==0n))select.push(t);algebra++;
  }
  if(onLine){
    assert.equal(select.length,0);
    assert(cross(sub(X0,ref[0]),sub(ref[1],ref[0])).every(y=>y===0n));
    line++;
    continue;
  }
  const v=sub(ref[1],ref[0]);
  const t0=select.find(t=>cross(normal(t),v).some(u=>u!==0n));
  const t1=select.find(t=>dot(normal(t),cross(normal(t0),v))!==0n);
  assert(t0!==undefined&&t1!==undefined);
  for(const t of [t0,t1]){
    const vals=P(X0,t), h=vals.reduce((a,b)=>a*b,1n)/Q**BigInt(d);
    assert(divs(h*Q**BigInt(d)).includes(vals[0]));
    divisor++;
  }
  const M=[...X0,...ref.flat()].map(abs).reduce(max,1n);
  const v1=cross(normal(t0),v),v2=cross(normal(t1),v);
  let count=0,matched=false;
  for(let x=-M;x<=M;x++){
    const d=x-X0[0];
    const num=X0.map((u,i)=>u*v[0]+v[i]*d);
    if(num.some(i=>i%v[0]!==0n))continue;
    const Y=num.map(u=>u/v[0]);
    if(Y.some(u=>abs(u)>M)||score(Y)!==BigInt(S))continue;
    assert.equal(dot(v1,sub(Y,ref[0])),dot(v1,sub(X0,ref[0])));
    assert.equal(dot(v2,sub(Y,ref[0])),dot(v2,sub(X0,ref[0])));
    count++;if(Y.every((y,i)=>y===X0[i]))matched=true;
  }
  assert(count<=3&&matched);line++;
}
console.log("PASS: four true whole-companion prime-bank cases,",algebra,"pair-product divisibility checks,",
            divisor,"exact divisor readouts and",line,"true cubic lines");
