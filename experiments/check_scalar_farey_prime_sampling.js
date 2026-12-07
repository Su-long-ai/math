#!/usr/bin/env node
"use strict";
// Exact lag and modular arithmetic, floating point only for oscillatory integral.
// No numerical asymptotic claim is made.
const assert = require("node:assert/strict");
const TAU = 2*Math.PI;
const mod = (x,q)=>((x%q)+q)%q;
const e = x=>[Math.cos(TAU*x),Math.sin(TAU*x)];
const add = (a,b)=>[a[0]+b[0],a[1]+b[1]];
const mul = (a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const norm = a=>Math.hypot(...a);
const absSq = a=>a[0]*a[0]+a[1]*a[1];
const gcd=(x,y)=>y===0?x:gcd(y,x%y);
const isPrime=q=>q>1&&Array.from({length:Math.floor(Math.sqrt(q))-1},(_,i)=>i+2).every(r=>q%r);
const primes=Array.from({length:305},(_,i)=>i+2).filter(q=>q>=153&&isPrime(q));
const pairs = new Map();
const A=[1,2,4,7,11,14], score = A.map(x=>x*x*x-2*x);
for(const a of score) for(const b of score)pairs.set(a+b,(pairs.get(a+b)||0)+1);
const R = new Map();
for(const [a,m] of pairs)for(const [b,n] of pairs)R.set(a-b,(R.get(a-b)||0)+m*n);
const stock = [new Map(R), new Map([...R].filter(([t])=>t%3===0)), new Map([...R].filter(([t])=>t%5===0))];
let aliases=0, arcTests=0, progressions=0;
const scale=0.39/306,gamma=2/13;
for(const a of stock){
  const B=[...a.values()].reduce((s,w)=>s+w*w,0), S=[...a.values()].reduce((s,w)=>s+w,0);
  const C=new Map();
  for(const [t,w] of a)for(const [s,v] of a)C.set(t-s,(C.get(t-s)||0)+v*w);
  for(const q of primes){
    let fp=0;
    for(let b=0;b<q;b++){
      let v=[0,0];
      for(const [t,w] of a)v=add(v,e(mod(t*b,q)/q).map(x=>x*w));
      fp+=absSq(v)/q;
    }
    let off=0;
    for(const [k,v] of C)if(k!==0&&k%q===0)off+=v;
    assert.ok(Math.abs(fp-(B+off))<1e-8*S*S);
    const buckets=new Map();
    for(const [t,w] of a)buckets.set(mod(t,q),(buckets.get(mod(t,q))||0)+w);
    assert.equal([...buckets.values()].reduce((s,w)=>s+w*w,0),B+off);
    aliases++;
    if(q>184)continue;
    for(const D of [1,3,11,37]){
      const residue=mod(7*q+2,D);
      const numerator=Array.from({length:q-1},(_,i)=>i+1).filter(b=>mod(b,D)===residue);
      let direct=0, arithmetic=0;
      const radius=scale/q;
      for(const [k,w] of C){
        const z=numerator.reduce((s,b)=>add(s,e(mod(k*b,q)/q)),[0,0]);
        const centered=mod(D*k,q)>q/2?mod(D*k,q)-q:mod(D*k,q);
        assert.ok(norm(z)/q<=2.1*Math.min(1/D,1/(1+Math.abs(centered)))+1e-11);
        if(k&&centered===D*k) assert.ok(norm(z)<=4);
        const edge=k===0?2*radius:Math.sin(TAU*k*radius)/(Math.PI*k);
        arithmetic+=w*edge*mul(z,e(k*gamma))[0];
        progressions++;
      }
      for(const b of numerator){
        for(const [k,w] of C){
          const edge=k===0?2*radius:Math.sin(TAU*k*radius)/(Math.PI*k);
          direct+=w*edge*e(mod(k*b,q)/q+k*gamma)[0];
        }
      }
      assert.ok(Math.abs(direct-arithmetic)<1e-11*S*S);
      assert.ok(direct>=-1e-11*S*S);
      arcTests++;
    }
  }
}
const fractions=[];
for(let q=1;q<=90;q++)for(let a=0;a<q;a++)if(gcd(a,q)===1)fractions.push([a,q]);
fractions.sort((x,y)=>x[0]*y[1]-y[0]*x[1]);
for(let i=0;i<fractions.length;i++){
  const [a,q]=fractions[i], [b,r]=fractions[(i+1)%fractions.length];
  const delta=b*q-a*r+(i+1===fractions.length?q*r:0);
  assert.ok(delta>=1);
  assert.ok(180*delta>=q+r);
}
console.log(JSON.stringify({aliases,arcTests,progressions,fractionSpacings:fractions.length}));
