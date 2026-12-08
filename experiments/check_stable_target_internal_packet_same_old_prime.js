#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const E=[8025159n,8022769n,4012581n,4003001n],Ep=[13490597n,13487497n,6745300n,6732880n],
 F=[12804213n,12801193n,6402108n,6390008n];
const f=x=>x*x*x-111n*x,mod=(x,p)=>(x%p+p)%p;
const oldP=127n,oldQ=23n,newP=199n,C=220n;
const G=A=>f(A[0])-f(A[1]),lev=A=>G(A)-f(A[2])+f(A[3]);
const U=[...E,...Ep,...F];assert.equal(new Set(U).size,12);
for(const A of [E,Ep,F])assert.equal(lev(A),C);
function checkInject(p,g){
 const A=U.map(x=>mod(g(x),p)).map(x=>x<p-x?x:p-x);
 assert.ok(!A.includes(0n));assert.equal(new Set(A).size,12);
}
checkInject(oldP,f);checkInject(oldP,x=>x);
for(const A of [E,Ep]){
 const lag=G(A)-G(F);assert.ok(lag!==0n);assert.equal(lag%(oldP*oldQ),0n);
 assert.ok(lag%newP!==0n);
}
function ports(E,F,p){
 const [x,y,X,Y]=E,[u,v,U,V]=F,j=x-y,r=X-Y,k=u-v,s=U-V;
 const a=x-u,b=y-v,c=X-U,d=Y-V;
 const de=mod((a-c)*(b-d),p);
 const N=mod((f(x)-f(u)-f(X)+f(U))*(a*b-c*d),p);
 const I=mod(C*(j-r)*k*s*(k-s)*(j*k-r*s),p);
 assert.ok(de&&N&&I);
 let u0=1n;while(mod(de*u0,p)!==1n)u0++;
 return [mod(N*u0,p),I];
}
assert.deepEqual(ports(E,F,oldP),[79n,49n]);assert.deepEqual(ports(Ep,F,oldP),[49n,27n]);
assert.deepEqual(ports(E,F,oldQ),[19n,16n]);assert.deepEqual(ports(Ep,F,oldQ),[9n,21n]);
const log=new Map();for(let i=0n,b=1n;i<22n;i++,b=b*5n%oldQ)log.set(b,i);
assert.equal(log.size,22);
const oldReal=Math.cos(2*Math.PI*(3*(19-9)/23+Number(log.get(16n)-log.get(21n))/22));
assert.ok(oldReal>0.8);
const [a,b]=F;
const Q=(x,y)=>x*x+x*y+y*y-111n;
assert.equal(Q(a,b)%newP,0n);assert.ok(Q(a,b)%(newP*newP)!==0n);
const r=mod(-a-b,newP);assert.equal(new Set([a,b,r].map(x=>mod(x,newP))).size,3);
assert.equal(mod(f(a)-f(b),newP),0n);assert.equal(mod(f(a)-f(r),newP),0n);
assert.ok(C%newP!==0n);
for(const J of [E,Ep]){
 assert.equal(new Set(J.map(x=>mod(f(x),newP))).size,4);
 for(const x of J)assert.ok(mod(f(x)-f(a),newP)!==0n);
}
// One target-internal pair is a single dictionary coordinate per wedge.
const options=[newP,2n,null,null];
const accepted=options.map(z=>+(z===newP));
const mean=accepted.map(x=>x*oldReal).reduce((a,b)=>a+b,0)/options.length;
assert.equal(mean,oldReal/options.length);

const top=25319627n, bottom=321041507n;
function isPrime(p){if(p<2n)return false;for(let d=2n;d*d<=p;d++)if(p%d===0n)return false;return true;}
function cleanRange(J,other,p){
 const [x,y]=J;const v=mod(-x-y,p);assert.ok(isPrime(p));
 assert.ok(p>x&&p>y);
 assert.equal(Q(x,y)%p,0n);
 assert.ok(Q(x,y)%(p*p)!==0n);
 assert.ok(C%p!==0n);
 assert.equal(new Set([x,y,v].map(w=>mod(w,p))).size,3);
 assert.equal(mod(f(v)-f(x),p),0n);
 for(const w of [...E,...Ep,...other])assert.ok(mod(f(w)-f(x),p)!==0n);
}
cleanRange(F.slice(0,2),F.slice(2),top);
cleanRange(F.slice(2),F.slice(0,2),bottom);
assert.ok(top!==bottom);
const dictTop=[top,newP,2n,null],dictBottom=[bottom,1511n,23n,null];
let goodKeys=0,firstMean=0,wedgeMean=0;
for(const u of dictTop)for(const v of dictBottom){
 const selected=+(u===top&&v===bottom);
 if(selected)goodKeys++;
 // Use the same old row gauge, here one real first arm plus the other arm's real relative phase.
 firstMean+=selected*(1+oldReal);wedgeMean+=selected*oldReal;
}
assert.equal(goodKeys,1);
assert.equal(firstMean/16,(1+oldReal)/16);
assert.equal(wedgeMean/16,oldReal/16);
console.log(JSON.stringify({privatePhysicalRoots:12,sameOriginalAssignedPrime:Number(oldP),sameOldProductPrime:Number(oldQ),sameFreshTargetPacket:Number(newP),oldRealWedge:oldReal,oldForBothPorts:true,trueOppositeIsolation:8,simultaneousRangePrimes:[Number(top),Number(bottom)],twoKeyAcceptances:goodKeys,twoKeyTrials:16}));
