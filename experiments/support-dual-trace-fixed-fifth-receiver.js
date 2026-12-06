#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const mod=(a,p)=>((a%p)+p)%p;
const f=(a,k)=>a*a*a+k*a;
const score=(b,k)=>b.reduce((a,x)=>a+f(x,k),0);
const nn=(b,k)=>{const s=score(b,k),l=b.reduce((a,x)=>a+x,0),H=b.reduce((a,x)=>a+x*x,0);
return [1,2,3].map(i=>{const [j,r]=[1,2,3].filter(z=>i!==z);return s-l*(H+2*k-b[0]*b[i]-b[j]*b[r]);});};
const sh=(a,z)=>{const x=z*z+2*a*z;return [x-a,x+a,-(x-a-z-1),-(x+a+z-1)];};
const ledger={physicalRows:0,pairReceipts:0,oldRows:0,freshRows:0,pureZeroExceptional:0,largestFieldFibre:0,realTwoPole:0,crtRecords:0};
for(const p of [5,7,11,17,23,31]){
 for(const k of [0,1,-3]){
  const bins=new Map(),ss=Array.from({length:p},(_,i)=>f(i,k));
  for(let x=0;x<p;x++)for(let a=0;a<p;a++)if(x!==a)for(let b=0;b<p;b++)if(b!==x&&b!==a)for(let c=0;c<p;c++)if(c!==x&&c!==a&&c!==b&&mod(x+a+b+c,p)){
    const s=mod(ss[x]+ss[a]+ss[b]+ss[c],p), ns=nn([x,a,b,c],k).map(z=>mod(z,p));
    ledger.physicalRows++;
    if(s)ledger.freshRows++;else ledger.oldRows++;
    for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
      const id=((((i*3+j)*p+x)*p+s)*p+ns[i])*p+ns[j];
      const m=(bins.get(id)||0)+1; bins.set(id,m); ledger.pairReceipts++;
      assert.ok(m<=27);ledger.largestFieldFibre=Math.max(m,ledger.largestFieldFibre);
    }
    if(k===0&&x===0&&s!==0&&ns[0]===0&&mod(3*ns[1],p)===s){
      const r=mod(b+c,p),rv=mod(r**4-3*r**3*a+5*r*r*a*a+a**4,p);
      assert.equal(rv,0);assert.equal(mod(a*(a-r)*(a+r),p),s);
      ledger.pureZeroExceptional++;
    }
  }
 }
}
const p=23, roster=42,B=[];let matched, fallback;
for(let a=1;a<=roster;a++)for(let b=a+1;b<=roster;b++)B.push([a,b,a**3+b**3]);
const old=new Map();
for(const [x,y,G] of B){if(matched)break;for(const [a,b,H] of B){
 const s=G-H,F=[x,y,-a,-b];
 if(s<=0||s%p||mod(x+y-a-b,p)===0)continue;
 const ids=F.map(v=>Math.min(mod(v,p),mod(-v,p)));
 if(ids.includes(0)||new Set(ids).size!==4)continue;
 const n=nn(F,0).map(v=>mod(v,p));
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const id=[s,i,j,n[i],n[j]].join(':'), prev=old.get(id)||[];
  const fnd=prev.find(E=>new Set(E.concat(F).map(v=>Math.min(mod(v,p),mod(-v,p)))).size===8);
  if(fnd){matched={E:fnd,F,s,i,j};break;}
  prev.push(F);old.set(id,prev); 
 }
 if(matched)break;
}}
assert.ok(matched); ledger.realTwoPole++;
assert.equal(score(matched.E,0),score(matched.F,0));
for(const i of [matched.i,matched.j]) assert.equal(mod(nn(matched.E,0)[i]-nn(matched.F,0)[i],p),0);
const E=sh(30,2),F=sh(30,6),s=score(E,0),D=37*73;
assert.equal(s,score(F,0));assert.equal(s%D,0);assert.ok(D>2*Math.max(...F.map(Math.abs)));
const residuePair=nn(F,0).slice(0,2);
const H=E.concat(F).map(Math.abs),A=[...new Set(H.concat(H.map(x=>-x)))];
for(const prime of [37,73]){
 assert.equal(new Set(F.map(x=>mod(x,prime))).size,4);
 const choices=[];
 for(let y=0;y<prime;y++)for(let z=0;z<prime;z++)for(let w=0;w<prime;w++){
  const b=[mod(F[0],prime),y,z,w];
  if(new Set(b).size!==4||mod(b.reduce((a,x)=>a+x,0),prime)===0||mod(score(b,0)-s,prime)!==0)continue;
  const a=nn(b,0);if(a.slice(0,2).every((x,i)=>mod(x-residuePair[i],prime)===0))choices.push(b);
 }
 assert.ok(choices.length<=27);assert.ok(choices.some(b=>b.every((x,i)=>mod(x-F[i],prime)===0)));ledger.crtRecords+=choices.length;
}
console.log(JSON.stringify({ledger,actualEightRoots:matched}));
