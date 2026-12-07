#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict'),mod=(x,p)=>((x%p)+p)%p;
function inv(a,p){for(let i=1;i<p;i++)if(mod(a*i,p)===1)return i;throw Error('nonunit');}
function literal(C,j,r,k,s){return [C*(j*k-r*s),(j-r)*(k-s)];}
function equalFrac([a,b],[c,d]){assert.ok(b!==0&&d!==0);assert.equal(a*d,c*b);}
function sumAlt(C,a,b,d,e){return [C*(a*e+b*d-d*e),d*e];}
let integerLifts=0,primeChart=0,cleanWitnesses=0,mappedPairs=0,largeImages=0;
const n=48, f=x=>x*x*x, ledger=new Map();
for(let x=1;x<=n;x++)for(let y=1;y<=n;y++)if(x!==y){
  const score=f(x)-f(y);
  if(!ledger.has(score))ledger.set(score,[]);
  ledger.get(score).push([x,y]);
}
for(const C of [7,8,14,26,28,35,126])for(const p of [23,29,41,47,59]){
  if(C%p===0)continue;
  const bins=new Map();
  for(const [a,as] of ledger){
    const bs=ledger.get(a-C);if(!bs||!mod(a,p)||!mod(a-C,p))continue;
    for(const A of as)for(const B of bs){
      const r=[...A,...B];
      if(new Set(r.map(x=>mod(x,p))).size!==4)continue;
      const key=mod(a,p);if(!bins.has(key))bins.set(key,[]);
      bins.get(key).push(r);
    }
  }
  for(const raw of bins.values())for(const E of raw)for(const F of raw){
    const [x,y,X,Y]=E,[u,v,U,V]=F;
    if(new Set([...E,...F]).size!==8)continue;
    const t=f(x)-f(y)-f(u)+f(v),S=f(X)-f(Y)-f(U)+f(V);
    assert.equal(t,S);assert.equal(mod(t,p),0);if(!t)continue;
    const d=x-X,e=y-Y,L=f(x)-f(X),M=f(u)-f(U);
    if(!mod(d,p)||!mod(e,p)||!mod(d+e,p))continue;
    const A=sumAlt(L-M,x-u,y-v,d+U-u,e+V-v);
    const B=sumAlt(L+M-C,x+v,y+u,d+v-V,e+u-U);
    if(!mod(A[1],p)||!mod(B[1],p))continue;
    equalFrac(A,literal(f(x)-f(u)-f(X)+f(U),x-u,X-U,y-v,Y-V));
    equalFrac(B,literal(f(x)+f(v)-f(X)-f(V),x+v,X+V,y+u,Y+U));
    assert.equal(f(x)+f(v)-f(y)-f(u),t);
    assert.equal(f(X)+f(V)-f(Y)-f(U),t);
    if(mod(A[0],p)&&mod(B[0],p))primeChart++;
    integerLifts++;
  }
}
for(const p of [19,23,29,37])for(const k of [0,5,-3]){
  const f=z=>mod(z*z*z+k*z,p),R=Array.from({length:p},()=>[]);
  for(let z=0;z<p;z++)R[f(z)].push(z);
  const pts=a=>R.flatMap((xs,g)=>xs.flatMap(x=>R[mod(g-a,p)].map(y=>[x,y])));
  for(const [a,C] of [[3,11],[11,3],[2,7]]){
    const L=pts(a), U=pts(mod(a-C,p)),Z=L.flatMap(l=>U.map(u=>l.concat(u)));
    const sources=Z.filter(([x,y,X,Y])=>mod(x-X,p)&&mod(y-Y,p)&&mod(x-X+y-Y,p)).slice(0,8);
    for(const E of sources){
      const [x,y,X,Y]=E,d=mod(x-X,p),e=mod(y-Y,p),l=mod(f(x)-f(X),p);
      const images=new Set();
      for(const [u,v,U,V] of Z){
        const A=[d+U-u,e+V-v].map(x=>mod(x,p)),B=[d+v-V,e+u-U].map(x=>mod(x,p));
        if([...A,...B].some(x=>!x))continue;
        const g=mod(f(u)-f(U),p);
        const aa=mod((l-g)*((x-u)*inv(A[0],p)+(y-v)*inv(A[1],p)-1),p);
        const bb=mod((l+g-C)*((x+v)*inv(B[0],p)+(y+u)*inv(B[1],p)-1),p);
        images.add(aa+','+bb);
      }
      largeImages+=Number(images.size>p);mappedPairs+=images.size;
      for(const E1 of sources){
        const [xx,yy,XX,YY]=E1,dd=mod(xx-XX,p),ee=mod(yy-YY,p);
        for(const k0 of [0,1]){
          const q=k0?e:-d; // U = u + q
          if(k0?(ee===e):((dd===d)||(mod(ee+d,p)===0)))continue;
          for(const [u,v] of L){
            const Uw=mod(u+q,p),l2=mod(f(u)-f(Uw),p);
            const W=R[mod(f(Uw)-a+C,p)];
            const shift=k0?[d,dd]:[-e,-ee,d,dd];
            if(shift.some(c=>mod(f(Uw)-f(v+c)-a+C,p)===0))continue;
            const res=k0?(y+u)*(l+l2-C):(x-u)*(l-l2);
            if(!mod(res,p))continue;
            for(const Vw of W)if(mod(3*Vw*Vw+k,p)){
              assert.ok(shift.every(c=>mod(Vw-v-c,p)));cleanWitnesses++;
            }
          }
        }
      }
    }
  }
}
assert.ok(integerLifts>100&&primeChart>0&&cleanWitnesses>100&&largeImages>100);
console.log('actual octets='+integerLifts+'; both-live alternate p modes='+primeChart+
  '; available private finite pole witnesses='+cleanWitnesses+'; combined phase image cells='+mappedPairs+'.');
