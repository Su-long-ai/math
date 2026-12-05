#!/usr/bin/env node
"use strict";
const A=require("node:assert/strict");
const f=x=>x**3+x;
const m=(x,p)=>(x%p+p)%p;
const mask=(x,p)=>Math.min(m(x,p),m(-x,p));
const sum=(X)=>X.reduce((s,x)=>s+x,0);
const gs=([a,b])=>f(a)+f(b);
const p=29, [a,b,c,d]=[[6,38],[11,39],[1,3],[13,15]];
const roots=[...a,...b,...c,...d], eps=[1,1,-1,-1,-1,-1,1,1], z=roots.map((x,i)=>eps[i]*f(x));
A.equal(new Set(roots.map(x=>mask(x,p))).size,8);
A.equal(new Set(roots.map(x=>mask(f(x),p))).size,8);
A.equal(sum(z),0);
const t0=gs(a)-gs(b),t1=gs(a)-gs(c);
A.equal(t0,-5568);A.equal(t1,55100);
A.equal(m(t0,p),0);A.equal(m(t1,p),0);
const groups=[gs(d),-gs(c),-gs(b),gs(a)];
A(groups.map(x=>m(x,p)).every((x,i)=>x===m((i===0||i===3)?groups[0]:-groups[0],p)));
const pivot=groups[0]-groups[3];A(pivot!==0&&m(pivot,p)===0);
A.equal(gs(d)-gs(a),-49532);
const x=[140,16,21,31,160,77,96,18], plus=new Set([0,3,5,6]);
const scores=x.map(f);
A.equal(new Set(x.map(v=>mask(v,p))).size,8);
A.equal(new Set(scores.map(v=>mask(v,p))).size,8);
const T=[1,2,4].map(bit=>sum(scores.map((s,i)=>(i&bit)?0:(plus.has(i)?s:-s))));
A.deepEqual(T,[-476470,-899522,2760568]);
A(T.every(t=>t&&m(t,p)===0));
A.equal(sum(scores.map((s,i)=>plus.has(i)?s:-s)),0);
const rr=scores[3]-scores[1]-scores[2]+scores[0];
A(rr!==0&&m(rr,p)===0);
const e=[scores[1]-scores[0],scores[2]-scores[0],scores[4]-scores[0]];
for(let i=0;i<8;i++)A.equal(m(scores[i],p),m(scores[0]+e.filter((_,j)=>i&(1<<j)).reduce((s,x)=>s+x,0),p));
// Ordinary raw injection is enough, even though the signed-score palette itself collides.
const oddP=23, odds=[2,3,4,67,1,14,33,64], zz=odds.map((x,i)=>(i<4?1:-1)*f(x)),
   I=[5,0,3,4], J=[5,1,2,7], o1=I.reduce((s,i)=>s+zz[i],0),
   o2=J.reduce((s,i)=>s+zz[i],0), oddPivot=zz[5]-zz[6];
A.equal(new Set(odds.map(x=>m(x,oddP))).size,8);
A.equal(sum(zz),0);
A.equal(I.filter(i=>J.includes(i)).length,1);
A.equal(o1,298080); A.equal(o2,-264868);
A([o1,o2,oddPivot].every(x=>x&&m(x,oddP)===0));
console.log("verified three true old locks with 4-, 5-, and 2-physical-root prime pivots",pivot,rr,oddPivot);
