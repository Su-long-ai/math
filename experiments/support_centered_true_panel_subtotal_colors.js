#!/usr/bin/env node
"use strict";
const assert=require("assert");
const F=x=>x*x*x;
const rawOut=[2n,-5n], L=[[20n,-11n,-16n],[173n,-64n,-170n]],
  R=[[9n,12n,-17n],[184n,248n,-278n]], SL=2573n, SR=-2456n;
for(const t of L)assert.equal(t.reduce((a,x)=>a+F(x),0n),SL);
for(const t of R)assert.equal(t.reduce((a,x)=>a+F(x),0n),SR);
assert.equal(SL+SR+rawOut.reduce((a,x)=>a+F(x),0n),0n);
const abs=x=>x<0n?-x:x;
const all=rawOut.concat(L.flat(),R.flat());
assert.equal(new Set(all.map(abs)).size,14);
const storeVar=new Map(),fixed=new Set(),literal=[];
const scoreVar=[F(L[1][0]),F(L[1][1]),F(R[1][0]),F(R[1][1])];
for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let m=1;m<128;m++){
  const rec=rawOut.concat(L[i],R[j]); assert.equal(rec.filter(x=>x>0n).length,4);
  let c=[0n,0n,0n,0n,0n],raw=0n;
  for(let k=0;k<7;k++)if((m>>k)&1){
    raw+=F(rec[k]);
    if(i&&k>=2&&k<5){
      if(k===4){c[0]+=SL;c[1]--;c[2]--;}else c[k-1]++;
    } else if(j&&k>=5){c[k-2]++;}
    else c[0]+=F(rec[k]);
  }
  assert.equal(raw,c.reduce((a,x,i)=>a+x*(i?scoreVar[i-1]:1n),0n));
  assert(raw!==0n);
  if(c.slice(1).every(x=>x===0n)){fixed.add(abs(raw));continue;}
  const s=c.find(x=>x!==0n)<0n?-1n:1n;
  c=c.map(x=>s*x);
  storeVar.set(c.join(","),s*raw);
  literal.push({i,j,m,key:c.join(","),s,raw});
}
assert.equal(storeVar.size,264);assert.equal(fixed.size,127);
const variable=[...storeVar.values()];
assert.equal(new Set(variable.map(abs)).size,264);
assert(variable.every(x=>!fixed.has(abs(x))));
const q=60000011n;
const mod=x=>(x%q+q)%q;
for(let k=2n;k*k<=q;k++)assert(q%k!==0n);
const fixedAll=[...fixed,...variable.map(abs)];
assert.equal(new Set(fixedAll.flatMap(x=>[mod(x),mod(-x)])).size,2*fixedAll.length);
assert.equal(new Set(all.flatMap(x=>[mod(F(x)),mod(-F(x))])).size,2*all.length);
const pow=(b,e)=>{let r=1n;for(b=mod(b);e;e>>=1n,b=b*b%q)if(e&1n)r=r*b%q;return r;};
const bit=(K,t)=>pow((K+t)*(K-t),(q-1n)/2n)===1n?0n:1n;
const basis=[],comb=[],list=[];
const n=variable.length;
let rank=0;
for(let K=1n;K<=700n&&rank<n;K++){
  if(fixedAll.some(x=>!mod(K+x)||!mod(K-x)))continue;
  let e=0n, d=1n<<BigInt(list.length);list.push(K);
  variable.forEach((t,j)=>{e|=bit(K,t)<<BigInt(j);});
  for(let j=n-1;j>=0;j--)if((e>>BigInt(j))&1n){
    if(basis[j]){e^=basis[j];d^=comb[j];}
    else {basis[j]=e;comb[j]=d;rank++;break;}
  }
}
assert.equal(rank,n);
let target=variable.reduce((a,t,j)=>a|(BigInt(Number(abs(t)%7n)>2?1:0)<<BigInt(j)),0n);
const targetCopy=target;
let answer=0n;
for(let j=n-1;j>=0;j--)if((target>>BigInt(j))&1n){target^=basis[j];answer^=comb[j];}
assert.equal(target,0n);
const offsets=list.filter((_,j)=>(answer>>BigInt(j))&1n);
const keys=[...storeVar.keys()];
for(const {key,raw} of literal){
  const j=keys.indexOf(key);
  const got=offsets.reduce((b,K)=>b^bit(K,raw),0n);
  assert.equal(got,(targetCopy>>BigInt(j))&1n);
}
const z0=L.length*R.length,lp=3,rp=4;
let total=0,center=0,panelWeight=0;
const ws=[1,.25,.75,.5];
for(let k=0;k<z0;k++){
  for(let i=0;i<lp;i++)for(let j=0;j<rp;j++){total+=ws[k]/(lp*rp);if(k===2)center+=ws[k]/(lp*rp);panelWeight+=1/(lp*rp);}
}
assert(Math.abs(total-ws.reduce((a,x)=>a+x,0))<1e-9);
assert(Math.abs(center-ws[2])<1e-9);assert(Math.abs(panelWeight-z0)<1e-9);
console.log("2x2 actual pure-cubic array with 14 isolated physical roots, 127 fixed cut classes, "+
  n+" compatible variable classes, "+offsets.length+" offsets solving an entire quotient-color pattern; centered conditional normalization passed");
